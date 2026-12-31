# R-136: the silver pesos of Peru, Central America and Colombia

Claude Code, 2026-12-20. Nothing in the app was changed. Gram figures are **derived**, by [data/derive.mjs](data/derive.mjs).

## Result

| Money                       | Years     | Fine silver a peso                                       | What it became                        | Ready to add              |
| --------------------------- | --------- | -------------------------------------------------------- | ------------------------------------- | ------------------------- |
| Peru's peso                 | 1822–1863 | 24.43 g, falling to 18.0 g, with exchange rates          | 0.8 of a sol, 1863                    | Yes                       |
| Central American peso       | 1824–1858 | 24.1 g, 22.9 g by 1847                                   | each state's peso, at par             | Yes                       |
| Colombia's peso before 1837 | 1819–1836 | 17.2 g, then 18.1 g in most coin; 24.43 g in a full peso | the peso of 1837, unchanged           | Yes, by extending `COP`   |
| Curaçao's peso              | 1799–1826 | 16.3 g, then 13.0 g                                      | the Dutch guilder, on 1 January 1827  | Yes                       |
| The Dominican peso          | 1844–1905 | paper, with scattered rates                              | 5 to the US dollar, 1905              | No                        |

Two findings matter beyond the new entries:

- **Two silver pesos ran side by side in Peru and in Colombia.** The full peso of the Spanish standard held 24.43 g. The small coin in daily use was struck at 8 dineros (two thirds fine) and held about 18 g to 8 reales.
- **The app's `COP` for 1837–1846 (24.443 g, D) is probably about a third too high** (24.443 against 18.11). See [Colombia](#3-colombia).

## 1. Peru

### The standard

- The coins kept the colonial weight and fineness, and the regulation of 24 April 1830 confirmed it: "las de plata tenían 10 dineros 20 granos lo que equivale a 0.900 fino" (Dargent 2021, p. 55).
  A decree of 30 September 1840 repeated it (p. 88). At the ordinance's 27.06 g this is 24.43 g fine.
- Assays agree. Lima dollars of 1822–35 averaged 416 grains at 901, 24.29 g; those of 1841, 415 at 899, 24.18 g (Eckfeldt and Du Bois 1842, pp. 97–98).
- A law of 2 June 1855 cut the peso to 480 granos, and one of 2 October 1857 to 475 at nine tenths, 21.34 g (Flatt). Few were struck, and the good coin was exported: the last regular 8 reales are of 1855.

### The money in use

Debased coin of 8 dineros, the _moneda feble_, was struck in Bolivia from 1830 and in southern Peru from 1835. Flatt, "Moneda Feble in Peru, 1830–1867":

- "by the first part of 1839, the only coins remaining in circulation in all of Peru were the debased pesetas and cuatros of Bolivia and South Peru."
- "The peso fuerte was valued at 48 British pence; in 1840 a peso of moneda feble was valued at 46 pence. In July 1861, the actual value in exchange was usually 37 pence".
- The government sold drafts on London at 42 pence, "set by the law of 1857", until September 1861. "That month the value of the debased peso fell to 36 1/2 pence."

So the feble passed at nearly the good peso's value in 1840, and at its silver by 1861: 36.5 ÷ 48 is 0.760, and its silver is 0.738 of the good peso's.

### The sol

- The law was passed on 31 January 1863 and signed on 14 February. "the debased peso's value was established as 80 centavos worth of the new coins" (Flatt). That is 10 reales to the sol, as Wikipedia has it ("Peruvian real").
- 0.8 of a sol is 18.00 g fine. The feble peso held 18.04 g. **The two figures agree within 0.3%, so the ratio of 1863 is the feble's, and not the good peso's.**
- Zegarra's working paper on Lima's loans uses the same two rates: "One feeble peso was equivalent to 0.8 soles and one silver peso was equivalent to one silver sol" (WP 39, p. 23).
- Wikipedia, "Peruvian sol (1863–1985)", says the sol replaced the Bolivian peso at par. That is the good peso or the boliviano, not the feble.

### Proposed values

| Years     | Value                           | Tier | Basis                                                                                |
| --------- | ------------------------------- | ---- | ------------------------------------------------------------------------------------ |
| 1822–1835 | 24.43 g of silver               | B    | The legal standard, and assays within 1%                                             |
| 1836–1839 | 24.43 g, low 18.04              | C    | Good coin in Lima; feble in the south, and everywhere by early 1839                  |
| 1840      | 46 pence sterling               | C    | Flatt                                                                                |
| 1841–1856 | filled by the second pass, §7     | C, D | No rate was found at first. Gootenberg (1990) says the period "lacks decent exchange rate data" |
| 1857–1860 | 42 pence, low 37                | C    | The government's rate for drafts. The market's was lower "toward the end of the decade" |
| 1861      | 37 pence                        | B    | July and September 1861                                                              |
| 1862–1863 | 18.00 g                         | B    | 0.8 of the sol                                                                       |

The peso of 48 pence is 5 to the pound. The pence convert through the app's sterling.

## 2. Central America

- A federal law of 19 March 1824 gave the coins their types; the mint at Guatemala struck them from that year (Wikipedia, "Central American Republic real"; Banco de Guatemala gives a decree of 19 April 1824). I did not find the law's text.
- The standard stayed Spain's: "The monetary system continues the same as that of the mother country" (Eckfeldt and Du Bois 1842, p. 42).
- Assays: dollars of 1824–36 averaged 415 grains at 896, **24.09 g** (1842, pp. 42–43). Later, "the dollar of 1847 is found to vary from 880 to 820 thousandths in fineness ; those of 1840 to 1842 averaged 887" (Du Bois and Eckfeldt 1852, under "Central America").
  At 415 grains, which is assumed for these years, that is 23.85 g and about 22.86 g. Their own price for the coin of 1847, 92 to 95 cents, agrees.
- The United States made these dollars legal tender at 100 cents, by the act of 25 June 1834, if of 415 grains.
- **The end.** The federation broke up in 1838–40, and its coinage went on: dollars to about 1849 (CoinWeek, after Krause). Costa Rica's own silver of 1846 was of 550 to 637 fine.
  Each state's peso followed at 8 reales to the peso: Costa Rica 1850, Guatemala 1859, Honduras 1862, El Salvador 1877, Nicaragua 1878.
  Guatemala's decree of 27 June 1859 says its earlier one of 11 April "altera el peso de la de plata", which is the change to its own standard.

| Years     | Silver                    | Tier | Basis                                        |
| --------- | ------------------------- | ---- | -------------------------------------------- |
| 1824–1839 | 24.09 g                   | B    | Assays of 1824–36, carried to 1839           |
| 1840–1846 | 23.85 g                   | C    | Assays of 1840–42, weight assumed            |
| 1847–1849 | 22.86 g, 22.05 to 23.66   | C    | Assay of 1847, weight assumed                |
| 1850–1858 | 22.86 g                   | D    | Carried on; no source found for these years  |

The provisional coins of Honduras, El Salvador and Costa Rica were worse and are not covered: Honduras's own reales began at a third silver in 1832 (Wikipedia, "Honduran real", unverified).

## 3. Colombia

The laws were read in the official collections.

- **1821.** Law of 29 September 1821, art. 2: all silver except Spanish milled coin and old cobs "se reacuñará con la misma ley y peso que asigna la ordenanza española, pero solamente se acuñarán pecetas, reales y medios reales" (_Cuerpo de leyes_, p. 152).
- **1826.** Law of 14 March 1826, art. 6: the small coins "será de solo ocho dineros ; y el peso del real de sesenta y ocho granos" (_Colección de las leyes_, p. 286). Eight reales hold **18.11 g**. Art. 7 keeps the Spanish standard for pesos, halves and quarters.
- **1836.** Law of 20 April 1836, art. 1: pesos of "diez dineros i veinte granos", and of 542 2/17 granos (_Recopilación de leyes de la Nueva Granada_, p. 375). **24.43 g.**
- **1839.** Law of 9 April 1839, arts. 1–2: pesos of 8 dineros, weighing "un décimo del marco" (p. 375). **15.34 g.** The coins carry "ley ocho dineros", "vale ocho reales". The small coins kept the standard of 1826.

The assays fit: 17.17 g for 1819–21, 24.59 g for 1835–36, and 15.69 g for 1839 (Eckfeldt and Du Bois 1842, pp. 46–48).

**The full peso was hardly struck.** Barriga Villalba, quoted by Dargent (p. 101): silver coined "entre 1820 a 1835 en moneda de buena ley fue apenas de $ 112,672", against $2,583,972 of 8 dineros and $277,832 of 7. So 96% of the silver struck was below standard (derived).

**The later peso confirms it.** Tate (1874, p. 182) says the old pesos were "20% less in value" than the new one of 5 francs, and were called "pesos of 8 decimos". Four fifths of 22.5 g is 18.0 g.

### A correction to propose for COP, 1837–1846

`COLOMBIA_REALES` has 24.443 g, from the Spanish dollar. That is the peso of the law of 1836, but the coin in use held 18.1 g, and from 1839 the new pesos held 15.3 g. I recommend 18.11 g with a range of 15.34 to 24.43 g, tier D.

### Extend COP, or add a currency

Nothing changed in 1837 except the unit that accounts were kept in: the reales went on at 8 to the peso. The laws of 1826 and 1836 already speak of _pesos_. I recommend extending `COP` back to 1819, with no new currency and no new link.

| Years     | Silver                       | Tier | Basis                                                                     |
| --------- | ---------------------------- | ---- | ------------------------------------------------------------------------- |
| 1819–1821 | 17.17 g                      | C    | Assay                                                                     |
| 1822–1825 | 17.17 g, high 24.43          | D    | Old coin; the law of 1821 struck only small pieces, and some at 7 dineros |
| 1826–1836 | 18.11 g, high 24.43          | D    | The law of 1826; the full peso rarely struck                              |
| 1837–1838 | 18.11 g, high 24.43          | D    | The same                                                                  |
| 1839–1846 | 18.11 g, from 15.34 to 24.43 | D    | The laws of 1836 and 1839 together                                        |

## 4. Curaçao

- Accounts: "De boeken werden gehouden in peso's, realen en stuivers. De peso op acht realen en de reaal op zes stuivers gerekend" (Simons 1868, p. 124). Kelly (1821, p. 365) says the same.
- The peso of account was below the Spanish dollar. 12 reaal made a dollar in 1799–1815 and 15 in 1815–28 (Wikipedia, "Curaçao reaal"). Kelly has 11, probably an older figure.
  The peso of 8 reaal is then 8/12 and 8/15 of a dollar: **16.29 g** and **13.04 g**.
- The end: a royal decree of 10 May 1826 withdrew the local coins, and Dutch money came in "Met den 1 sten Januari 1827" (Simons, p. 125). Wikipedia's 1828 is wrong or means the last withdrawals.
- **The ratio to the guilder is disputed.** Wikipedia has 3⅓ reaal to the guilder, or 2.4 guilders to the peso. That treats a Curaçao stuiver as a Dutch one. The decree did not: it made the Curaçao stuiver 2½ cents, the fifth of a dollar (3 reaal) 50 cents, and the dollar 2.50 guilders.
  These give 1.20 guilders by the stuiver and **1.33** by the silver (derived). I recommend 1 peso = 1⅓ guilders, tier C, with the other figures in the note.

| Years     | Silver  | Tier | Basis                  |
| --------- | ------- | ---- | ---------------------- |
| 1799–1814 | 16.29 g | C    | 12 reaal to the dollar |
| 1815–1826 | 13.04 g | C    | 15 reaal to the dollar |

## 5. The Dominican peso: not ready

It began in 1844 at par with Haiti's gourde (Wikipedia). It was paper, reissued and repudiated several times, so one series would join several different moneys. Rates found:

- Early 1861: 500 to the peso fuerte, redeemed by Spain at 250 (a study of the annexation's finances, seen only in a search result; **unverified**).
- 1867: a gold doubloon, $16.50 at par, "became worth $125 in 1867", and later "Four thousand dollars were paid for a gold doubloon" (US Commission of Inquiry 1871, a witness). That is 7.6, then about 242, to the dollar (derived).
- 1 July 1867: the customs took paper “al cambio de cinco unidades de papel por una en dinero fuerte” (García, vol. 4, p. 149).
- 1870: old treasury notes "400 for one dollar, (silver,)" and credit notes 30 (the same, the government's statement of its debt).

Missing: 1844–60, 1862–66 and 1871–1904. The annexation study and Dominican central bank publications are the next places to look.

## 6. Codes, signs and pictures

- **Codes** (the user's choice). By the catalogue's rules: `X-PEP` for Peru's peso, `X-CWP` for Curaçao's, and `X-XCA` for Central America's, since the country no longer exists. All three are free.
- **Signs:** no writing of the time with a sign was found for any of them. Leave them without one.
- **Pictures:** Central America has one on Commons, "Central American Republic 8 Reales Coin 1824 Guatemala.png" (CC0). Found on integration (2026-12-20): Lima's 8 reales of 1822 (CC BY 2.0), Cuzco's of 1831 and 1838 from the Bibliothèque nationale de France, New Granada's of 1819 (public domain) and 1846 (CC BY-SA 4.0), and Curaçao's third of a dollar stamped 5, about 1818 (CC BY-SA 4.0).

## 7. Sources and licences

| Source                                                                                                                                                                                                                                              | Used for            | Licence                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ---------------------- |
| H. P. Flatt, "Moneda Feble in Peru, 1830–1867", in _The Coinage of El Perú_ (American Numismatic Society), from p. 191. [Text](http://numismatics.org/digitallibrary/ark:/53695/nnan75697), which carries no page numbers                             | Peru                | CC BY-NC; facts cited  |
| E. Dargent Chamot, _La moneda en el Perú_, vol. 2 (2021). [PDF](https://www.tesorillo.com/articulos/libro/Peru_vol_2.pdf)                                                                                                                              | Peru, Colombia      | In copyright           |
| L. F. Zegarra, Peruvian Economic Association WP 39. [PDF](https://perueconomics.org/wp-content/uploads/2014/01/WP-39.pdf)                                                                                                                              | Peru                | In copyright           |
| P. Gootenberg, "Carneros y Chuño", _HAHR_ 70:1 (1990). [Article](https://read.dukeupress.edu/hahr/article/70/1/1/146641/Carneros-y-Chuno-Price-Levels-in-Nineteenth)                                                                                  | Peru                | In copyright           |
| J. R. Eckfeldt and W. E. Du Bois, _A Manual of Gold and Silver Coins_ (1842). [Scan](https://archive.org/details/manualofgoldsilv00eckfuoft)                                                                                                           | Assays              | Public domain          |
| The same, _New Varieties of Gold and Silver Coins_ (1852). [Scan](https://archive.org/details/newvarietiesgol00boisgoog)                                                                                                                               | Central America     | Public domain          |
| _Cuerpo de leyes de la República de Colombia_, vol. 1 (1822). [Scan](https://archive.org/details/cuerpodeleyesdel00colo)                                                                                                                               | Law of 1821         | Public domain          |
| _Colección de las leyes dadas por el Congreso_ (laws of 1825–26). [Scan](https://archive.org/details/colecciondelasle01colo)                                                                                                                           | Law of 1826         | Public domain          |
| _Recopilación de leyes de la Nueva Granada_ (1845). [Scan](https://archive.org/details/recopilacindele00plazgoog)                                                                                                                                      | Laws of 1836, 1839  | Public domain          |
| _Tate's Modern Cambist_ (1874). [Scan](https://archive.org/details/tatesmoderncamb00tategoog)                                                                                                                                                         | Colombia            | Public domain          |
| G. J. Simons, _Beschrijving van het eiland Curaçou_ (1868). [DBNL](https://www.dbnl.org/tekst/simo041besc01_01/simo041besc01_01_0011.php)                                                                                                              | Curaçao             | Public domain          |
| _Dominican Republic. Report of the Commission of Inquiry_ (1871). [Scan](https://archive.org/details/cu31924021083344)                                                                                                                                 | Dominican peso      | Public domain          |
| J. G. García, _Compendio de la historia de Santo Domingo_, vol. 4. [Scan](https://archive.org/details/compendiodelahis04garc)                                                                                                                          | Dominican peso      | Public domain          |

The figures from Eckfeldt and Du Bois (1842 and 1852), Colombia's laws of 1821, 1826, 1836 and 1839, and Tate were checked on the page images on 2026-12-20 and agree. Flatt, Dargent and Simons were read in the publishers' own texts, which are not scans.

## 8. Not reached

- The Banco de la República's and the Peruvian central bank's sites turned scripts away as bots. Torres García's _Historia de la moneda en Colombia_ opens in a browser at the [Banco's repository](https://repositorio.banrep.gov.co/items/2665c571-b38b-4e59-b644-60ce22a41d78) and was not read. The laws it describes were read instead.
- The federal law of 1824, and Barriga Villalba's history of the Bogotá mint (quoted through Dargent).
- Exchange rates on Lima for 1841–53 (1854–56 found in the second pass, §7).

## 7. The gaps, second pass

2026-12-20. Every quotation here from a scan was read on the page image.

**Peru, 1841–1856.** Two United States consuls give the peso in US cents, in the _Report on the Commercial Relations of the United States with All Foreign Nations_ (1856):

- Arica, 18 November 1854: "A Peruvian dollar varies but very little from 90 cents federal currency at any time in the year" ([vol. 3](https://archive.org/details/commercialrelations03statrich), pp. 463–464). About 44 pence (derived).
- Callao, soon after the end of 1855: "now usually valued at from 80 to 85 cents of United States currency" ([vol. 1](https://archive.org/details/commercialrelations01statrich), p. 695). The middle is about 41 pence (derived).

They fall between the 46 pence of 1840 and the 37 of 1861. No rate was found for 1841–53. Flatt puts the fall "Toward the end of the decade", the 1850s, so 46 pence is carried on, at D. Mitre also has 46 pence in 1840, and 36 in 1860 (_El monedero de los Andes_, 1986; text layer, page not checked).

**Central America, 1840–1858.** [Dunlop](https://archive.org/details/travelsincentra00dunlgoog), there in 1844–46, found the worn cut silver that was the commonest coin "one-fifth lighter than a new hard dollar, which passes for the same value" (p. 323). [Squier](https://archive.org/details/statescentralam00squigoog) has the same money in Honduras in 1858, with foreign coins "at their true valuation" (p. 271). So a peso was worth between 19.5 and 24.1 g of silver (derived).

**Colombia.** Dunlop (p. 323) names New Granada among the states that had lately debased their small silver, which supports the correction in §3.

**The Dominican peso, 1844–1861: rates found.** [García, _Compendio de la historia de Santo Domingo_](https://archive.org/details/compendiodelahi00garcgoog), gives the state's own rates, in paper pesos to the silver peso (_peso fuerte_):

| From                | Paper to one silver peso | García        | Note                                                                          |
| ------------------- | ------------------------ | ------------- | ----------------------------------------------------------------------------- |
| by 1848             | 10                       | pp. 68 and 73 | Customs. He calls it "ínfimo é ilusorio": the paper was already worth less     |
| 3 May 1850          | 20                       | p. 68         | Customs, for three quarters of the duty                                        |
| 2 June 1851         | 40                       | p. 73         | Customs; again in the law of 13 June 1853 (p. 120)                             |
| 15 September 1854   | 50                       | p. 140        | Customs                                                                       |
| 1859                | 500                      | p. 356        | What the state gave for Báez's repudiated notes; it had offered 2,000 to 1     |
| 16 March 1861       | 250                      | p. 400        | The price at which all the paper was to be called in, as Spain took over       |

Market rates, found on integration in the same book:

| When           | Paper to one silver peso | García  | Note                                                                                      |
| -------------- | ------------------------ | ------- | ----------------------------------------------------------------------------------------- |
| 1856           | 68¾                      | p. 240  | When Báez took office; 1,100 to the gold ounce. It then rose to 50 before the tobacco crop |
| May 1857       | 68¾                      | p. 242  | The government's price for its new notes, after which the paper collapsed                 |
| September 1858 | 133 (derived)            | p. 308  | Santana: 40 million in paper worth about 300,000 silver pesos                             |

Customs rates lag behind the market, so C at best, and D to 1850. 1844–47, 1859 and 1860 have no usable rate. The silver peso was one US dollar ("1 piastre = $1 = 100 cents, United States currency",
_Commercial Relations_, [vol. 2](https://archive.org/details/commercialrelations02statrich), p. 341). The later money is in the next part.

**Added 2026-12-20** as `X-DOR`, 1844–1861, by the user's decision.

### The Dominican Republic after 1865

Two more moneys, both added on 2026-12-20. This replaces §5's "not ready".

**`X-DOT`, the Treasury's paper, 1865–1870.** García, [vol. 4](https://archive.org/details/compendiodelahis04garc), names the issues of 1865–67 in the decree that retired them (p. 190), so they are one money.

| When             | Paper to one silver peso | Source                                                                                                                                                                    | Tier |
| ---------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 23 October 1865  | 1, the face value        | García, p. 34                                                                                                                                                             | D    |
| October 1867     | 7.14 (derived)           | US consul: $1,250,000 worth $150,000 to $200,000; [_Commercial Relations_ 1866–67](https://archive.org/details/commercialrelati1866unit), p. 723. The customs' 5: García, p. 149 | C    |
| 14 May 1868      | 400                      | agreed with the merchants; García, p. 169                                                                                                                                 | C    |
| 11 February 1870 | 400                      | decree; García, p. 190. The "billetes de banco" of August 1867 at 30 (p. 191)                                                                                             | B    |

It is tied to the Mexican silver peso, because the US dollar was paper too in those years. An OCR copy of the consul's report reads $1,350,000; the page image has $1,250,000. No rate was found for 1866. The app shows 1868 as D, by its rule for a fall of more than tenfold in one year.

**`X-DOS`, the peso of 1877–1905.**

| Years     | Value                           | Source                                                                                                                                    | Tier |
| --------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1877–1888 | the Mexican dollar              | Schoenrich (1918), [p. 383](https://archive.org/details/santodomingocoun00scho): mainly Mexican silver in circulation                      | D    |
| 1889–1894 | the Mexican dollar              | [_Statesman's Year-Book_ 1899](https://en.wikisource.org/wiki/Page:Statesman%27s_Year-Book_1899_American_Edition.djvu/1342), p. 986         | C    |
| 1895–1896 | the Mexican dollar, carried on  | the same: no national money yet coined in September 1896                                                                                  | D    |
| 1897      | 2.36 to the US dollar (derived) | US consul: 2.27, 2.50 and 2.32; [_Commercial Relations_ 1896–97](https://archive.org/details/commercialrelat15unkngoog), vol. 1, pp. 763–764 | C    |
| 1898      | 3                               | US consul: a premium of 200 per cent; [_Commercial Relations_ 1898](https://archive.org/details/commercialrelat06unkngoog), vol. 1, p. 753  | C    |
| 1899–1904 | 5                               | Schoenrich, p. 384; the year 1899 from Schaaf, [_Paper Money of the Dominican Republic_](https://archive.org/details/dominicanpapermoney) (2012) | C    |
| 1905      | 5, by the law of 19 June        | Schoenrich, p. 384                                                                                                                        | B    |

The National Bank's notes fell further than the silver: in 1901 $5,000 in gold bought $36,113 of them, 7.2 to one (_Commercial Relations_ 1901, read in OCR only).

Not added: the paper of the Cibao's war government, 1863–65, taken at 5,000 to the silver peso in September 1865 (García, vol. 4; OCR only); Spain's notes of 1862; the Dominican franco of 1891, which never replaced the peso. Schaaf says the government's first rate in 1859 was 2,000 to the dollar, then 500, which agrees with García. The text of the law of 1905 was not found.

## 8. Venezuela, Newfoundland and Peru's libra (2026-12-20)

Three more currencies from R-129's list, all added.

**`X-VEP`, Venezuela's peso, 1830–1871.** The unit of account was the peso of 8 reales in worn silver (macuquina), not the peso fuerte.

| Years     | Value                           | Source                                                                                                                                                                                                  | Tier |
| --------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1830–1831 | 1.25 to the US dollar, carried  | the table of December 1830 was not found                                                                                                                                                                | D    |
| 1832–1847 | 1.25 (derived)                  | peso fuerte at 10 reales of macuquina, the peso 8; Wikipedia, "Currency of Venezuela"                                                                                                                   | C    |
| 1848–1861 | 1.34⅜                           | law of 1848; [_Commercial Relations_ 1856](https://archive.org/details/commercialrelations03statrich), vol. 2, p. 390, vol. 3, pp. 437 and 441                                                          | B    |
| 1862–1871 | 6.50 to the pound               | the same law (vol. 3, p. 441). 6.60 for 90-day bills in 1867, and the peso still at 74.42 cents in silver ([1866–67](https://archive.org/details/commercialrelati1866unit), p. 762); the same to 1872 (OCR) | B    |

The volumes date the law both March and 30 May 1848. The venezolano (5 francs) was 1.25 pesos by the law's rate for the 5-franc piece (derived).

**`X-NFP`, Newfoundland's pound, 1825–1864.** 1.2 to the pound sterling: Chalmers (1893), pp. 170–171 (C to 1844, B to 1855), then the act of 1856, as the colony's [act of 1862](https://bnald.lib.unb.ca/sites/default/files/NL_1862_cap%2010_edited.pdf) states it (A). Local accounts also used 115.38, from the dollar's official overrating. **A correction:** the app's link from sterling to the Newfoundland dollar repeated Wikipedia's "equal to sterling". It is replaced by a link from this pound, at 4 dollars.

**`X-PEL`, Peru's gold libra, 1898–1931.** The sovereign's equal, and 10 soles from 1901 (Wikipedia; the app's own sol has the same peg). It has no value where the sol has none (1915–18).

**Not added: Peru's inca, 1880–1882.** No source for its value was read. The places to look are _Legislación monetaria del Perú_ (1913; [archive.org](https://archive.org/details/legislacinmoneta00unse), lending only) and the central bank's _Historia de la moneda en el Perú_ (its site refuses automated reading).

**Found on the way:** the app had no exchange rate for the Peruvian sol in 1875–1900. Filled the same day (§9).

## 9. Peru's sol, 1875–1900 (2026-12-20)

On 1 August 1875 the banks' notes stopped being changed for silver (Dargent 2021, p. 159). From then there were two soles. `PES` stays on the silver one, which joins its rates of 1874 and 1901. The paper one is a new entry, **`X-PEB`, 1875–1887**; its forced currency ended on 18 November 1887 (Dargent 2021, p. 180).

The rates are yearly series of Peru's central bank (BCRPData), in pence for 90-day bills on London. The bank's terms allow reuse with the source named ("Puede reproducirse total o parcialmente, sin autorización expresa, siempre y cuando se cite la fuente").

| Money          | Years     | Source                                                                                                                                                    | Tier |
| -------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| Paper, `X-PEB` | 1875–1885 | [CD12048DA](https://web.archive.org/web/20260720013913/https://estadisticas.bcrp.gob.pe/estadisticas/series/anuales/resultados/CD12048DA/html): 37.00 pence down to 2.01                                                                                                               | B    |
|                | 1886      | derived: 26.13 paper to the silver sol ([CD12047DA](https://web.archive.org/web/20260712002643/https://estadisticas.bcrp.gob.pe/estadisticas/series/anuales/resultados/CD12047DA/html)), and that at 34.71 pence                                                                       | C    |
|                | 1887      | none found                                                                                                                                                |      |
| Silver, `PES`  | 1875–1879 | derived: the paper rate times the paper price of the silver sol (CD12048DA × CD12047DA), as the silver series has no figures ("n.d.")                     | C    |
|                | 1880      | 39 pence in March: [Armas Asín 2001](https://revistas.pucp.edu.pe/index.php/historica/article/download/8713/9090), p. 76                                  | C    |
| | 1881 | worked out from the sol's 22.5 g of silver (25 g at nine-tenths, by the law of 1863: Dargent 2021, p. 110) at the year's silver price (US Mint): 40.4 pence | C |
|                | 1882–1900 | [CD12049DA](https://web.archive.org/web/20250523061242/https://estadisticas.bcrp.gob.pe/estadisticas/series/anuales/resultados/CD12049DA/html): 40.00 down to 22.73 (1896), and 23.98 in 1900                                                                                          | B    |

**Where the figures were read.** On 2026-12-20 the bank's pages and its public API gave the years of these series without the values. The values are from the Wayback Machine's copies of the same pages.

**Checks.** The silver sol held 22.5 g of fine silver. At the US Mint's yearly silver prices that is within 10% of every rate used for 1875–1900 (derived). The official rate of October 1886 was 25.50 paper to one silver, and the free one 33.33 (Dargent 2021, p. 180), against the year's 26.13. Armas Asín has the paper sol at 14 to 15 pence late in 1879 and 4.5 in August 1880, against 16.78 and 5.61 for the years.

**Not used:** the paper rate times the paper price for 1880–1883. It gives 44.7, 35.9, 33.1 and 32.2 pence, which do not fit the silver rates around them; the paper fell too fast for yearly figures to be multiplied.

**The inca can now be valued.** Armas Asín (2001, p. 76) gives it 48 pence by the decree of March 1880, and the state changed it at 8 paper soles. Added the same day (§10).

## 10. Peru's inca, 1880–1882 (2026-12-20)

**`X-PEI`.** Piérola's decree of March 1880 made the inca the unit, at 48 pence and five pesetas (Armas Asín 2001, p. 75). The gold incas were never struck (Dargent 2021, p. 168); the money was notes, issued from November 1880 to January 1881.

| Years     | Value                                                                                                                                                               | Tier |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1880      | 48 pence, by the decree. Paper soles were changed for incas at 15.40 on 28 December (Armas Asín, p. 82), which at 12.5 paper soles to the silver one is about 48 pence (derived) | C    |
| 1881–1882 | 10 paper soles, the rate at which García Calderón's government turned them back into soles (Dargent 2021, p. 171)                                                  | C    |

The first rate for paper soles, 8 to the inca from 13 November 1880 (Armas Asín, p. 81), is a link in the lineage, not a value: by the end of December the market took 15. Wikipedia dates the inca 1881–1882; the decree and the first notes are of 1880.

## 11. A last check for missing currencies (2026-12-20)

The silver sol's 1881 is now worked out from its silver (§9), so it is C, not D.

Wikipedia's list of historical currencies, its navboxes and its "Currencies of …" categories for the Americas and Oceania (270 articles) were compared with the catalogue, and each country's years were checked for gaps. The currencies still missing:

| Currency | Years | What it was | State |
| --- | --- | --- | --- |
| Bermudian pound | 1842–1970 | equal to sterling; 2.40 Bermudian dollars to it in 1970 | one fixed rate |
| Curaçao guilder | 1828–1940 | the Dutch guilder, with local notes from 1892 | one fixed rate |
| British Columbia dollar | 1865–1871 | equal to the Canadian dollar | one fixed rate |
| New Guinean pound | 1915–1966 | equal to the Australian pound | one fixed rate |
| Solomon Islands pound | 1899–1966 | sterling, then the Australian pound | one fixed rate, a change in the 1930s |
| French Antilles franc | 1945–1959 | Guadeloupe, Martinique and French Guiana between their francs and the French franc | needs a source for the rate |
| British Honduras | 1825–1894 | sterling, then Guatemala's silver peso after 1873 | needs sources |
| British West Indies islands | 1840–1949 | sterling, reckoned in dollars at 4s 2d; Trinidad's notes from 1905 | needs a decision on how to show it |
| Nicaragua, Honduras | 1858–1878, 1858–1862 | reales of the old federation | no rates found yet |

Left out for now: index units of account (Chile's UF, Brazil's URV, and other ISO fund codes, which the catalogue build skips; see §12), plans, scrip, tokens, cryptocurrencies and currencies only proposed. New Brunswick, Greenland and the Pacific dollars at par (Cook Islands, Niue, Kiribati, Tuvalu, Pitcairn) are aliases of the currencies they equalled. Early commodity money (rai stones, quachtli, axe-monies) is for R-130.

## 12. The rest of §11 (2026-12-20)

Added as the user asked, at par with the money each equalled. Sources and pictures are in the code; Chalmers is *A History of Currency in the British Colonies* (1893).

| Code | Currency | Years | Value | Tier |
| --- | --- | --- | --- | --- |
| `X-BMP` | Bermudian pound | 1842–1970 | sterling; 2.40 dollars to it in 1970 | B |
| `X-CWG` | Curaçao guilder | 1827–1940 | the Dutch guilder | B |
| `X-BCD` | British Columbia dollar | 1865–1871 | the Canadian dollar | B |
| `X-PGP` | New Guinean pound | 1915–1966 | the Australian pound | B |
| `X-SBP` | Solomon Islands pound | 1899–1966 | sterling to 1929; the Australian pound from 1930 (C to 1934, when the islands were unsure which) | B, C |
| `X-BZH` | British Honduras dollar | 1855–1894 | 4s sterling to 1875 (Chalmers p. 142); the Guatemalan dollar 1876–78; the Mexican 1879–84; the Peruvian sol 1885–86; the Guatemalan dollar by proclamation 1887–93 (pp. 144–145) | B, C |
| `X-XWA` | West Indian dollar of account | 1838–1949 | 4s 2d sterling, the merchants' dollar in Barbados, Trinidad and Grenada while sterling was the legal money (p. 59; Trinidad p. 123) | B |

- **Lineage.** The Bermuda and Curaçao predecessors (`X-BMC`, `X-CWP`) and New Guinea's mark now lead to these, not to sterling, the Dutch guilder and the Australian pound. British Honduras's dollar leads to the Belize dollar in 1894 at 1.9 (D, derived from the Guatemalan peso's rate; no rate for the change was read). The dollar of account leads to Trinidad's dollar (1935) and the BWI dollar (1949).
- **French Antilles.** After 1 July 1944, when R-104 ends the islands' francs, the French franc itself circulated in Guadeloupe, Martinique and French Guiana, with notes of the Caisse centrale for the three (Wikipedia, "Guadeloupe franc", "French Guianan franc"). Unlike Réunion, they did not take the CFA franc. So no new currency: the old French franc (`X-FRR`) now lists the three as issuers, with "French Antilles franc" as an alias.
- **Central America.** No rate or assay was found for the federation's reales in Honduras (to 1861), El Salvador (to 1876) or Nicaragua (to 1877), so these years stay empty. Carrying the Central American peso (`X-XCA`) past 1858 was tried and dropped: the build then reads it as a denomination of Guatemala's peso from 1871, which no source supports. Leads: Squier (1858) for Honduras; Nicaragua's and El Salvador's laws creating their pesos.
- **Aliases.** New Brunswick (`X-CAP`, `CAD`), Greenland (`X-DKR`, `DKK`), the Cook Islands, Niue and Pitcairn (`NZD`), Kiribati and Tuvalu (`AUD`).
- **Units of account.** Added later the same day as the user decided (§13).

## 13. Index units of account (2026-12-20)

The catalogue takes ISO 4217 codes from CLDR but skips those CLDR marks as not legal tender, apart from the ECU. The user decided to add the index units that prices and contracts are written in. They are entries of their own, of kind `account`, each linked to its currency by the yearly average of its daily values (derived) from the issuer's own series. The averages are in `scripts/data/sources/index-units.json`.

| Code | Unit | Years | Series | Tier |
| --- | --- | --- | --- | --- |
| `CLF` | Chile's Unidad de Fomento | 1977–2025 | Banco Central de Chile, daily values (from August 1977) | A |
| `MXV` | Mexico's UDI | 1995–2025 | Banco de México, SIE series SP68257 (from 4 April 1995) | A |
| `UYI` | Uruguay's Unidad Indexada | 2002–2025 | INE, historical series (from June 2002) | A |
| `UYW` | Uruguay's Unidad Previsional | 2018–2025 | INE (from 30 April 2018) | A |
| `XDR` | The IMF's special drawing right | 1970–2025 | IMF Exchange Rates, SDRs per US dollar, period average | A |
| `X-BRU` | Brazil's URV | 1994 | at par with the dollar, March to June 1994 (Wikipedia); became the real at CR$2,750 | B |

**Not added:**
- **Colombia's UVR and UPAC:** added afterwards (below).
- **Ecuador's UVC:** added afterwards (below).
- **Bolivia's Mvdol (`BOV`):** a unit kept at the official dollar rate, so in effect the dollar. Not added.
- **Settlement and fund codes (`USN`, `CHE`, `CHW`):** prices are never quoted in them.
- **Chile's UF before 1977:** monthly from 1967, not in the central bank's daily series.

**Colombia, added later the same day.** The Banco de la República's statistics portal (suameca) has an open search service behind its multiple-download page. The site's certificate chain lacks its intermediate (GeoTrust EV RSA CA G2), which was supplied, so verification stayed on. Its series 850 (UVR, daily from 1 January 2000) and 90 (UPAC, daily from 15 September 1972 to 31 December 1999), in pesos, give `COU` for 2000–2025 and `X-COA` for 1972–1999, both A. The UPAC's last value over the UVR's first is 160.75 (derived), shown as an informational link. The bank's data are CC BY-SA 4.0 (its listing on datos.gov.co).

**Ecuador, added later the same day.** The user saved Suárez Giordano's article (*Ecuador Debate* 31, April 1994, pp. 165–168). It gives the UVC's rule, not its values: each day it rose with the consumer price index of the month before last, UVC(t) = UVC(end of last month) × (IPC(t−1) / IPC(t−2))^(d/m) (p. 166, the formula partly garbled in the scan). From 10,000 sucres on 28 May 1993 (Wikipedia), on the IMF's monthly index for Ecuador, it comes to 10,957 sucres in October 1993. The article has 100 UVC at "cerca de S/.1.100.000" that month. `ECV` is entered for 1993–1999 as yearly averages so derived, C. A lag of two months instead gives 11,184 for October 1993 and averages 1–2% higher. The UVC ended with dollarisation on 9 January 2000. Its last value, about 64,500 sucres (derived), would come to about 2.58 US dollars at 25,000 sucres to the dollar; no source for its conversion was read.

## 14. The last gaps in the Americas and Oceania (2026-12-20)

Each country's years were checked against the catalogue, and Wikipedia's currency articles for the region again. Added as the user decided:

| Change | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| `X-PMF`, Saint Pierre and Miquelon franc | 1890–1959 | the French franc to 1945, then the CFA franc; 50 to the new franc in 1960 | B (C, D where the franc is) | Wikipedia |
| `X-BZC`, British Honduras's Jamaica currency | 1784–1854 | £1 10s 9d to sterling (derived from the dollar at 6s 8d and 4s 4d), then £1 13s 4d from 1825; 3 dollars to its pound in 1855 | C, B | Chalmers (1893), pp. 140–143 |
| `X-XOP`, the Japanese Oceanian pound | 1942–1945 | no value | – | Wikipedia |
| Sterling in the Leeward and Windward Islands | St Vincent 1840, St Lucia 1841, Dominica 1842, Antigua 1847, St Kitts 1849, Montserrat 1864, to 1948 | issuers of `GBP` | – | Chalmers, pp. 78 and 91 |
| Montserrat in the BWI dollar | 1949–1965 | issuer of `X-XWD` | – | – |
| The Spanish dollar to 1826 | Bolivia, and Guatemala, El Salvador, Honduras, Nicaragua, Costa Rica | `X-XSD` ends in 1826, not 1821 | – | Potosí struck it to 1825 |
| The Prince Edward Island dollar (1871–1873) | – | an alias of `CAD` | – | Wikipedia |

- **Sterling.** CLDR doesn't list the islands for sterling, so the catalogue's overrides gained `moreIssuers`, and `EXTRA_PERIODS` gives the history the same years.
- **The Oceanian pound.** No source read gives its value. Malaya's occupation dollar was issued at par with the Malayan dollar (Wikipedia), but nothing read says the same of this one.
- **Still open.** Honduras's and Nicaragua's years between the federation's reales and their own pesos (1859–61, 1859–77), and the years with a currency but no rate: Colombia 1847–70 and 1886–1906, Paraguay 1856–1922, Uruguay 1862–70 and 1875–85, Nicaragua 1930–45.

## 15. Years without a rate (2026-12-20)

The years in which a currency of the Americas had no value, found by checking each currency's years against `history.json`. Filled:

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Nicaraguan córdoba (`X-NIR`) | 1930–1932 | par with the dollar; the customs still rated the dollar at C$1.00 throughout 1932, after exchange control began on 13 November 1931 | B | customs resolution No. 174 of January 1932 (La Gaceta No. 22) |
| | 1933–1935 | taken as par | D | the decree of October 1936 set an "official" 110%; the commission's rates for export drafts from November 1934 were not found |
| | 1936 | 1.02 (derived: par, then 1.10 from 15 October) | C | Decreto No. 15, La Gaceta No. 227 |
| | 1937 | 1.81 (derived: 1.10, then 2.00 from 16 March) | C | the exchange commission's resolution, La Gaceta No. 60 |
| | 1938 | 3.16, the geometric mean of 2 and 5 (derived) | D | the rate was declared free in December 1937 (La Gaceta No. 281); the official 5 by December 1938 |
| | 1939–1944 | 5.00 | B | League of Nations, Money and Banking 1942/44, Table IX (p. 75): 20 US cents each December 1938–44; the 1940 law's 0.17773 g of gold (p. 157) |
| | 1945 | 5.00 (banks bought at 500 for 100 dollars, sold at 503.75) | B | Decreto Ejecutivo No. 16, La Gaceta No. 50 |
| Uruguayan peso (`X-UYN`) | 1862–1870, 1875 | the gold peso of 1862, 4.70 to the pound (derived from 10 million pesos = £2,127,660) | C | Díaz (2018), p. 5; inconvertible notes in 1865–70 and 1875 |
| | 1876–1885 | the same | B | Díaz: the gold standard from 1876 |
| Guatemalan peso (`X-GTP`) | 1859–1869 | the Central American peso's silver, 22.86 g, cut silver a fifth lighter as the low end | C | Young (1925), p. 22; Eckfeldt and Du Bois (1852) |
| Salvadoran peso (`X-SVO`) | 1877–1882 | foreign silver pesos of 25 g at .900, 22.5 g of silver | C | Young, p. 64 |
| Costa Rican colón (`CRC`) | 1896–1899 | the silver peso still in use until gold was paid out in July 1900, 22.5 g of silver; £1 cost 12.79 colones in January 1900 | D | Young, p. 196 |

The Nicaraguan decrees are read from Justia's transcriptions of La Gaceta. The resolution of August 1939 that set 400% for customs duties is not used: by then the League of Nations has the official rate at 5.

Still open on 2026-12-20, with what was found (Colombia, Paraguay and Costa Rica were mostly filled later, [§16](#16-colombia-paraguay-and-costa-rica-2026-12-24)):

- **Colombia, 1847–1870** (silver, the peso of 10 reales from 1847, the decimal peso later) and **1886–1906** (paper money, which fell to about a hundredth of its value): no assay of the coins after 1847 and no yearly series of the paper's rate was found. Leads: the laws of 1847 and 1857 on the peso's standard; Urrutia and Arrubla's historical statistics.
- **Paraguay, 1856–1922** and **1935–1943**: the paper peso. Reinhart and Rogoff's workbook has nothing before 1946.
- **Uruguay, 1949–1951**: Reinhart and Rogoff give an official 3.49 and a parallel 2.2–2.6, while the app has 1.52 (Clio Infra) for 1946–48 and 2.75 for 1952: which rate is wanted is a choice, not filled.
- **Honduras, 1862–1878**: copper and nickel provisional money that fell out of use (Young, p. 92), then foreign silver; no rate or date was found for the change.
- **Costa Rica, 1914, 1917, 1919–1920**, and **Colombia, 1915–1918**: wartime years without a rate.

## 16. Colombia, Paraguay and Costa Rica (2026-12-24)

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Colombian peso (`COP`) | 1847–1852 | 22.5 g of silver, the peso of 10 reales (five francs); 18 g, the peso of 8, as the low end | C | Ocampo (1994), p. 3 |
| | 1853–1861 | yearly, 0.994–1.054 to the US dollar | B | Mejía and Parra-Montoya (2022), Table 1 |
| | 1862–1870 | the same, taken to the pound at 4.8665 gold dollars (derived), as the US dollar was paper | C | the same |
| | 1886–1899 | the silver peso of .900, 1.187 falling to 2.410 to the dollar | C | the same; partly inferred from legal equivalents |
| | 1905–1906, 1915–1918 | the gold peso, 0.947–1.088 to the dollar | B | the same |
| Colombian paper peso (`X-COB`, new) | 1886–1905 | 1.438 falling to 104.741 to the dollar; 100 to the gold peso, fixed in 1905 | B | the same; Ocampo, p. 32 |
| Paraguayan peso (`X-PYP`) | 1856–1859 | 17.2 to the gold onza, 5.33 to the pound (derived) | C | Campos (1918), p. 34 |
| | 1860–1864 | the same carried on; gold was at a premium of up to 25% about 1860 | D | Campos, pp. 32–33 |
| | 1871–1875 | five francs, at par with gold: 5.04 to the pound (derived) | B | Campos, pp. 34–35 |
| | 1880–1889 | about 5 to the pound | D | Prado (2024), p. 29, citing La Dardye (1892) |
| | 1891 | 33.3 to the pound (derived from the year's spending in both) | C | Mulhall (1892), p. 647 |
| | 1892 | 30 to 35 to the pound | C | the same |
| | 1893–1916 | the yearly average price of 100 gold pesos in paper, 600 rising to 4,000 | B | Campos, table after p. 40 |
| | 1917–1919 | 33.29–38.40 to the gold peso, then the means of monthly averages, 27.59 and 18.55 | C, B | Schurz (1920), p. 181 |
| | 1935–1943 | the official rate on Buenos Aires: 21.09, 46.4, 70 and 77 to the Argentine paper peso | C, D, C, B | League of Nations, Statistical Year-Books 1936/37 (p. 220) and 1942/44 (p. 204) |
| Paraguayan guaraní (`PYG`) | 1943–1945 | 32.26 US cents, then 32.36 | B, C | League of Nations, Money and Banking 1942/44, p. 75 |
| Costa Rican colón (`CRC`) | 1914, 1917, 1919, 1920 | 2.24, 2.89, 3.94, 3.26 to the dollar, read off a chart (derived) | D | Young (1925), p. 223 |

- **Two Colombian moneys.** As with Peru, the paper is its own currency and `COP` stays the coin. `COP` has no value for 1900–1904: the table gives none for coin, and the money in use was paper.
- **The dollar of 1862–1870.** The article doesn't say which US dollar it means. Its 1.070 for 1864 can only be the gold one: in greenbacks the peso would have been about 2.2.
- **Checks.** Campos's averages lie between the lowest and highest rates that Schurz prints separately, except 1916 (40.00 against a highest of 39.54). Mejía and Parra-Montoya's paper rates agree with Meisel's monthly Bogotá series (Sánchez 1994, pp. 179–182): 1.40 in 1886 at five pesos to the pound is 7.0, as is 1.438 to the dollar. Paraguay's 77 to the Argentine paper peso comes to 308 to the dollar, against 310 from the guaraní's first quotation.
- **Conversion of Paraguay's gold rates.** The gold peso is five francs (Campos, p. 40; Schurz, p. 179, $0.9648). To 1899 it is taken to the pound; from 1900 to the Argentine paper peso at 0.44, as Asunción quoted gold through Buenos Aires.
- **Paraguay, 1936–1940.** The yearbooks disagree on when 61.50 became 70: "from 1937" (1942/44) or July 1938 (1938/39, p. 223). The later one is used.

Still open:

- **Paraguay, 1865–1870 and 1890**: filled since, in §18.
- **Paraguay, 1876–1879 and 1920–1922**: filled since, in §17.
- **Colombia, 1876–1885**: moved to silver since, by the user's decision (§17).
- **Honduras, 1862–1870** (1871–1878 are filled in §17), and **Uruguay, 1949–1951** (left open here; filled on 2026-12-24 by R-014, see §23): as in §15.
- Not used: the Banco de la República's repository answers with a bot check, so Urrutia and Arrubla's tables were not read there.

## 17. Colombia's silver, and more of Paraguay and Honduras (2026-12-24)

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Colombian peso (`COP`) | 1876–1885 | the silver peso of .900: 1.089, 1.067, 1.096, 1.096, 1.050, 1.059, 1.094, 1.172, 1.145, 1.145 to the US gold dollar | C | Mejía and Parra-Montoya (2022), Table 1 |
| Paraguayan peso (`X-PYP`) | 1876–1879 | 4 shillings, 5 to the pound | D | Statesman's Year-Book 1881, p. 559 |
| | 1920 | 10.97 to the Argentine paper peso (derived) | D | between Schurz (1920), p. 181, and the League, p. 250 |
| | 1921, 1922 | 48.16 and 51.23 to the US dollar, the means of monthly averages (derived) | B | League of Nations, Memorandum on Currency 1913–1925, vol. II, p. 250 |
| Honduran peso (`X-HNP`) | 1871–1878 | 22.5 g of silver, foreign pesos of 25 g at .900 (derived) | D | Lazo (1888) in _Revista de la Universidad_, February 1909, p. 73; Young (1925) |

- **Colombia.** The user chose silver on 2026-12-24. The legal peso was gold, five francs, and the app had used that par; silver was the money in use, up to 15% below par by 1884 (Ocampo, p. 12). 1871–1875 keep the par. For 1876–1878 the figures go to the pound at 4.8665 gold dollars, as in §16.
- **Paraguay, 1876–1879.** The yearbook's rate equals the legal value of 1871 and may only repeat it. Campos (pp. 36–37) infers a fall from 1875, as the customs then took notes at a daily rate, but gives none.
- **Paraguay, 1920.** The League's table on p. 48 puts the dollar in December 1920 at 232% of its pre-war cost. Its December 1921 and 1922 figures (345 and 316%) against 54.9 and 50.3 pesos put that cost at 15.9, so December 1920 was about 36.9 to the dollar (derived). That is above the year's mean used here, as it should be in a year when the peso was falling.
- **Honduras.** Lazo, who directed the mint, says the nickel money of 1869 passed at 100 for one within a month, then at 500, and was then refused, and that silver "de todas partes (Chile, Perú, etc)" came back. He gives no year. 1871 is inferred.

Still open:

- **Paraguay, 1865–1870 and 1890**: filled since, in §18.
- **Honduras, 1862–1870**: provisional copper, then nickel, both falling; Lazo gives no rate against silver for the copper.
- **Uruguay, 1949–1951**: left open here; filled on 2026-12-24 by R-014 (see §23).

Mulhall's lower value for Paraguay's peso in 1860 is now used (§18).

## 18. Paraguay's war notes, 1860 and 1890 (2026-12-24)

| Years | Value of the Paraguayan peso (`X-PYP`) | Tier | Source |
| --- | --- | --- | --- |
| 1860 | 7.07 to the pound: 60 to 80 hard centavos, 69 as the geometric mean, at 4.90 hard pesos to the sovereign (derived) | D | Mulhall (1876), p. 329; the sovereign from the Mulhalls' _Handbook of the River Plate_ (1875), p. 413 |
| 1865–1870 | 12.6, 16.8, 20.2, 25.2, 42.0 and 50.4 to the pound: 60, 70, 75, 80, 88 and 90% lost against gold (derived) | D | the law of 31 July 1871, in Pusineri Scala, from the _Registro Oficial_ for 1871, p. 224 |
| 1890 | 9.30 to the pound: 184 for 100 in gold, between 170 and 200 (derived) | D | Ashwell, _La crisis de 1890_ |

- **1860.** The user chose to correct this year only (2026-12-24). The value it replaces, 5.33, was the decree's rating.
- **The war years.** The scale was set afterwards, to settle debts, and Triffin called it arbitrary (quoted by Rahi). It is the only year-by-year figure found. One independent check: Gould, the British envoy, wrote in 1867 that British employees, paid half in paper, lost "nearly forty per cent" of their wages by its fall (Masterman, p. 179). If that is of the whole wage, the paper had lost about 80% (derived), against the law's 75% for the end of 1867. Rahi gives 85% for 1869 where Pusineri Scala gives 88. The register for 1871 itself wasn't found online: the two scanned volumes begin in 1876 and 1886.
- **1890.** Ashwell has 132 paper pesos for 100 in gold from the spring of 1889, 170 at the end of October, over 200 at the end of 1890 and 500 in September 1891. Bourgade la Dardye's limit of 180 for 1889 agrees. Ashwell's "50 pesos fuertes por 100 pesos oro" for early 1889 can't be a price, and is probably a premium of 50% or a slip.

Still open:

- **Paraguay, 1861–1864 and 1889**: updated the same day, by the user's decision ([§19](#19-haitis-gourdes-the-first-world-war-and-other-years-without-a-rate-2026-12-24)).
- **Honduras, 1862–1870**: Lazo (§17), the US consul at Omoa for 1862–63 and a web search give no rate for the copper. The consul prices exported silver and coin in dollars only. 1870 was filled later (§19).
- **Uruguay, 1949–1951**: left open here; filled on 2026-12-24 by R-014 (see §23).

## 19. Haiti's gourdes, the First World War and other years without a rate (2026-12-24)

The user decided to update Paraguay's 1861–64 and 1889. Every currency of the Americas and Oceania was then checked for years with no value.

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Paraguayan peso (`X-PYP`) | 1861–1864 | 6.73, 7.21, 7.76 and 8.41 to the pound: 25, 30, 35 and 40% lost against gold (derived; was 5.33) | D | the law of 31 July 1871, in Pusineri Scala (§18) |
| | 1889 | 6.66 to the pound: 132 for 100 in gold (derived; was 5) | D | Ashwell (§18) |
| Haitian gourde (`X-HTA`) | 1842–1869, 13 years | from 14.9 to the pound in 1842 to about 14,900 in 1869 | D; 1863 and 1865 C | St John, _Hayti, or the Black Republic_ (1884), pp. 338–343; [Péan (2013)](https://www.alterpresse.org/Monnaie-economie-et-pouvoir-en-Haiti-troisieme-de-quatre-parties), parts 2 and 3 |
| Haitian gourde (`X-HTB`) | 1870–1871 | 300 to the silver dollar | D | St John, p. 340 |
| Haitian gourde (`HTG`) | 1872–1880 | the American dollar in coin, 4.8665 to the pound | D | St John, pp. 340 and 343 |
| Peruvian sol (`PES`) and libra (`X-PEL`) | 1915–1918 | 2.36, 2.18, 1.98 and 1.88 soles to the US dollar: the middle of the year's highest and lowest (derived) | C | Banco Central de Reserva del Perú, series CD12083DA and CD12084DA, in the Wayback Machine's copies |
| Ecuadorian sucre (`ECS`) | 1914–1920 | 2.10, 2.16, 2.27, 2.44, 2.35, 2.11 and 2.38 to the US dollar | C | Naranjo, _El patrón oro en el Ecuador_, Anexo 6, from Arosemena (1990) |
| Venezuelan bolívar (`VEB`) | 1918–1919 | 20.25 and 22 to the pound, the year's averages | B | _Statesman's Year-Book_, 1919, p. 1336; 1921, p. 1373 |
| Canadian dollar (`CAD`), and with it Newfoundland's | 1900–1908 | one US dollar, both on gold | B | Wikipedia, “Canadian dollar” |
| Salvadoran real (`X-SVR`) | 1859–1876 | an eighth of a foreign silver peso: 2.81 g of silver (derived) | D | Young (1925), p. 64 |
| Honduran peso (`X-HNP`) | 1870 | nickel at 192 centavos to the silver peso: 11.7 g of silver (derived) | D | the governor of Yoro's order of 17 November 1870, in [Zepeda (2026)](https://www.latribuna.hn/2026/09/19/monedas-que-circularon-en-honduras-durante-la-decada-de-1870/) |

- **Haiti.** This replaces the earlier finding that no source gives a rate for the first gourde. The sources quote silver dollars or Spanish doubloons of 16 dollars. They are turned into pounds by the doubloon's gold, 4.96 dollars to the pound, because the US dollar was depreciated paper in 1862–78. St John's page 343 prints "in 1857, 30 to 1; in 1859, 3000 to 1", but he is describing Salnave's war of 1867–69, and Péan has 30 in 1867: the years are misprints. For 1869 he has 3,000 and at one time 6,500, Péan 4,000 to 5,000. Péan's 12 to the dollar for 1855 doesn't fit his own doubloon rates (253 in 1853 and 278 in 1856, or 16 and 17 to the dollar), so 1855 is left out. The years between the quoted ones are empty.
- **Peru.** The bank's titles are the wrong way round: "Más bajo" has the higher figure in every year. Its own averages begin in 1920. In 1920 the average was 4.59 dollars to the libra and the middle 4.42, so the middle can be a few per cent out.
- **Ecuador.** Albornoz has higher official rates, 2.80 in 1918 and 4.00 in 1920. Arosemena's table is the only one with every year. It gives 4.14 for 1921, where the League of Nations' July to December average is 3.66.
- **Honduras.** The boards that fixed coin values in 1874 (Yuscarán, Santa Rosa de Copán) took the Peruvian sol and the five-franc piece at one peso. That supports §17's value for 1871–78.

Still open:

- **Honduras, 1862–1869**: no rate for the copper.
- **Bolivia, 1863 and 1914–1919**: the _Statesman's Year-Book_ converts at the fixed 12.50 to the pound, which isn't a market rate for the war.
- **Venezuela, 1915–1917**: the Year-Book's averages were found only for 1918 and 1919; the editions of 1916 to 1918 weren't found on the Internet Archive.
- **Cuba, 1899–1914**: left empty by R-030, as US money was the official money. Filled in §23.
- **Haiti, 1813–1841** and the years between the quoted ones to 1868.
- **Smaller currencies**: searched next; see §20.
- **Uruguay, 1949–1951**: left open here; filled on 2026-12-24 by R-014 (see §23).
- **Colonial currencies before 1800** have many years between quotations, as their sources do.

## 20. The smaller currencies' missing years (2026-12-24)

The user asked for a search for the smaller currencies left open in §19.

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Argentine real (`X-ARE`) | 1827–1840, 1842–1850 | 17.23 to 19.28 pesos of small cut silver to the gold doubloon at Buenos Aires, 8 reales to the peso (derived) | C | [Djenderedjian, Martirén and Moyano (2021)](https://revistas.ides.org.ar/index.php/desarrollo-economico/article/download/135/35), chart 1 |
| | 1841, 1851–1853 | the years beside them: 17.38 and 18 (derived) | D | the same |
| | 1854–1881 | 18 to 22.14 Bolivian pesos to the doubloon at Rosario; 1855 and 1863 interpolated by the authors | C; those two D | the same, table 1 |
| Danish West Indian rigsdaler (`X-VIR`) | 1808–1848 | 16.18 g of silver: 100 were 64 specie of 25.28 g (derived) | C | [Sømod, _Mønter fra Dansk Vestindien_](https://www.danskmoent.dk/soemod/dvisom2.htm) |
| | 1849 | 100 to 64 dollars | C | the same |
| Colombian real (`X-COR`) | 1820–1837 | an eighth of Colombia's peso: 2.15 g of silver to 1825, then 2.26 g (derived) | C and D | the laws and assays already used for `COP` (§3) |
| Chilean peso (`X-CLS`) | 1828–1829 | 24.431 g of silver, the first monetary law's | D | Subercaseaux (1922), p. 46 |
| Boliviano (`BOL`) | 1863 | 500 granos at .900, 22.46 g of silver (derived) | C | [law of 29 June 1863](https://www.lexivox.org/norms/BO-L-18630629-6.xhtml) |
| Puerto Rican peso (`X-PRP`) | 1824–1827, 1829–1830 | the 12½% discount of 1821 and 1831, with 25% and 6½% as the bounds | D | Navarro, already cited |
| Haitian gourde (`X-HTA`) | 1826 | 1.25 to the Spanish dollar | C | [Mackenzie, _Notes on Haiti_ (1830)](https://archive.org/details/notesonhaitimade02mack), vol. 2, p. 196 |
| | 1837 | 2.5 to the Spanish dollar | D | Péan (2013), part 2 |
| Dominican peso (`X-DOR`) | 1844 | 50 to the doubloon, the rate of issue | D | [Escolano](https://www.institutomora.edu.mx/amec/XVIII_Congreso/Luis%20Alfonso%20Escolano.pdf), p. 4 |
| Martinique franc (`X-MQF`) | 1854 | 5½% premium on Paris, the middle of 5 and 6 | D | Basiège (1860) |
| Guadeloupe franc (`X-GPF`) | 1855 | 7% premium | D | Buffon (1979), p. 170 |
| | 1938–1943 | 0.75% premium, its rate from 1930 to 1937, carried | D | the banks' reports, as before |

- **Danish West Indies, corrected.** The app had 1.25 to the rigsbankdaler for 1819–48, taking Danish Wikipedia's "4/5 of the Danish rigsdaler" to mean the new one. Sømod shows it was the old courant: 100 West Indian were 128 rigsbankdaler. The value was too low by more than a third. Silver is used, not the rigsbankdaler, because Denmark's paper was below its silver in those years. The change to the daler of 1849 is now 1.5625, not the app's own 2.3, and the daler's par with the dollar now has a source.
- **Colombia, corrected.** The real of 1820–26 was an eighth of the Spanish dollar while the app's own Colombian peso was lighter. Both now use the same silver.
- **Argentina.** The chart is drawn as lines in the PDF, so its points were measured, not read by eye: good to about 0.02. The prices are Buenos Aires' for small cut coin to 1850, then Rosario's for the Bolivian peso. Provinces differed: in 1881 the doubloon cost 21.86 at Rosario and 30.1 at Tucumán. The paper prints 27.45 g for the doubloon; the app's usual 27 g is kept, 1.6% less.
- **Haiti.** St John's page 342 has "3½ to 1" "soon" after the notes of 1826, without a year. His page 337 has the doubloon at 40 gourdes under Boyer, which is 2.5 to the dollar.

Still open, after this search:

- **Haiti, 1813–1825, 1827–1836, 1838–1841** and the years between the later quoted ones. Franklin (1828) and Mackenzie describe Pétion's debased coin and give no rate; Kelly (1821) has only the dollar.
- **Dominican peso, 1845–1847 and 1859–1860, and the paper of 1866.** Escolano has 500 to the silver dollar "at the beginning of 1861", against the 250 Spain paid, and an official range of 50 to 4,500 to the doubloon without years.
- **Guadeloupe, 1856–1857, and Martinique, 1857.** Buffon has 10 to 12% some time after April 1855, already used for 1859.
- **Not improved:** Honduras 1862–69, Bolivia 1914–19, Venezuela 1915–17 (§19).

Some of these were filled the next day: see §21.

## 21. Haiti's early gourde, Venezuela 1915–17 and Bolivia's 1917 (2026-12-25)

A further search for the years still open in §20.

| Currency | Years | Value | Tier | Source |
| --- | --- | --- | --- | --- |
| Haitian gourde (`X-HTA`) | 1820–1825 | par: 16 to the doubloon | D | [Ritter (1836)](https://archive.org/details/naturhistorische00ritt_0), p. 145; St John, p. 337 |
| | 1838–1839 | 37 to the doubloon, the mean of both years | C | [Candler, _Brief Notices of Hayti_ (1842)](https://archive.org/details/briefnoticesofha00cand_1), p. 104 |
| | 1841 | 46 to the doubloon: the middle of 48 (Candler, p. 117) and 44 (derived) | D | the same; [Schœlcher (1843)](https://archive.org/details/coloniestranger00schogoog), p. 276 |
| Venezuelan bolívar (`VEB`) | 1915 | 5.31 to the US dollar (derived) | C | [Supplement to Commerce Reports 48b, 29 December 1916](https://archive.org/details/supplementtoc48191617unit), p. 3 |
| | 1916 | 5.18, December 1915's rate | D | [48a, 31 December 1917](https://archive.org/details/supplementtoc48191731unit), p. 3 |
| | 1917 | 5.14: the middle of 5.08 and 5.20 (derived) | C | [48a, 20 March 1919](https://archive.org/details/supplementto48191920unit), p. 27 |
| Boliviano (`BOL`) | 1917 | 11.7 to the pound: the middle of 19 and 22 pence (derived; was 13.3) | C | [Schurz, _Bolivia_ (1921)](https://archive.org/details/boliviacommercia00unitrich), p. 248 |

- **Haiti, 1820–1825.** Ritter says a Spanish dollar was usually changed for four "Gourtins" and that they were light. That the gourdin was a quarter of the gourde is not said there. St John has the paper of 1826 "reducing the exchange of the doubloon from 16 to 1 (par) to 40 to 1".
- **Venezuela.** The same supplement of 1919 (p. 29) has the dollar between 4.20 and 4.80 in 1918, which fits the 20.25 to the pound already used. "It was only in 1918 that the violent fluctuations of exchange set in" (p. 27). For 1916 the consul gives no figure.
- **Bolivia, 1914–1919.** These years already had rates (R-014), measured on a chart in the central bank's history; §20 was wrong to list 1914–19 as missing. Schurz prints the Banco de la Nación's highest and lowest 90-day rates, in pence, read on the page image: 18½ and 15 in 1914, 16¾ and 15, 19¾ and 16¾, 22 and 19, 22 and 19½, 19⅞ and 18¾ in 1919. The chart falls within them in every year but 1917, where its bar is exactly 1916's again. Only 1917 was changed. His text has 19½ pence in April 1914, above his table's highest.
- **Santo Domingo.** The US commission of 1871 has the doubloon at 125 paper dollars in 1867, later 4,000, and par at 16.50. It has nothing for the open years.

Still open:

- **Haiti**: 1813–1819, 1827–1836, 1840, and the years between the later quoted ones. A keyword search of Brown (1837), one volume, found no rate. All but 1868 were filled in §22.
- **Dominican peso**: 1845–1847 and 1859–1860 (filled in §22), and the paper of 1866 (§20).
- **Guadeloupe, 1856–1857, and Martinique, 1857** (§20; filled in §22), and **Honduras, 1862–1869** (§19). Not searched again.

## 22. The last gaps in Haiti, Santo Domingo and the French Antilles (2026-12-25)

A search for the years still open in §21. Some have a source of their own. The rest are estimates between two sourced
rates, labelled as such and graded D, by the rule the user agreed on 2026-12-24 (a gap is filled with a labelled estimate; R-124 did the same).

| Currency | Years | Value | Source |
| --- | --- | --- | --- |
| Haitian gourde (`X-HTA`) | 1818–1819 | par with the Spanish dollar | [Ardouin, vol. 11 (1860)](https://archive.org/details/etudessurlhistoi11ardo), p. 330 |
| | 1842 | 44 to the doubloon, the middle of 40 (Ardouin, p. 202) and 48 (Péan); was 48 | the same |
| | 1813–1817 | par (estimate) | carried back from 1818 |
| | 1827–1836 | 1.77 to the dollar (estimate) | between 1.25 in 1826 and 2.5 in 1837; [Ardouin, vol. 10](https://archive.org/details/etudessurlhistoi10ardo), p. 79 |
| | 1840, 1844–1846, 1850–1852, 1854–1855, 1857, 1860–1862, 1864, 1866 | the middle of the rates on either side (estimates) | §19, §21 |
| Dominican peso (`X-DOR`) | 1847 | 10 to the silver peso | [the president's message to the Senate, October 1946](https://memoriahistorica.senadord.gob.do/bitstreams/0f3f6eed-1861-49ad-8286-144aa85499e9/download), p. 26 |
| | 1845–1846 | 3.5 (estimate) | between 3.1 in 1844 and the customs' 4 of April 1847: [García, vol. 2 (1894)](https://archive.org/details/compendiodelahi02garcgoog), p. 337 |
| | 1859–1860 | 183 (estimate) | between 133 in 1858 and 250 in 1861 |
| Martinique franc (`X-MQF`) | 1857 | 11.75% below the French franc (estimate) | between 7% in 1856 and 16.5% in 1858 |
| Guadeloupe franc (`X-GPF`) | 1856 | 7% (estimate) | Martinique's premium that year |
| | 1857 | 11.25% (estimate) | between 7% in 1855 and 15.5% in 1858; Buffon (1979), p. 171, has 10 to 12% some time between |

- **Middles** are geometric for the paper currencies and simple for the Antilles' premiums. Where the two rates are furthest apart (1826 and 1837, 1849 and 1853), the estimate can be out by about 40% either way.
- **Haiti, 1818–1825.** Ardouin, a senator under Boyer, worked out a pension owed for the seven years after Pétion's death. It was paid in Spanish money because the national money "à cette époque, était au pair de celle-là". He says nothing of 1813–1817, when the light coins of 1813 were new and widely forged.
- **Haiti, 1842.** He was at the council where Boyer proposed to redeem the notes at 50 to the doubloon, "bien que dans le commerce on en fît l'échange à 40 gourdes". Pages 202 and 330 were read on the page images.
- **Santo Domingo, 1847.** Heneken and Rojas told Congress that the peso had fallen to "diez centavos". The message quotes them; their own speech was not seen. The customs took the paper at 4 from 6 April and 6 from 7 July (García, pp. 337 and 340, read on the page images).
- **Santo Domingo, 1859–1860.** Báez's repudiated notes were taken at 2,000 and then 500 to the silver peso. The estimate is for the ordinary paper.
- **Martinique, 1857.** An earlier pass had left it out as "only midpoints of our own".

Still open:

- **Haiti, 1868**: the paper went from 30 to the dollar in 1867 to 3,000 in 1869, so a middle would mean nothing. Filled in §23 from dated quotations.
- **Dominican paper of 1866** (`X-DOT`): between face value in 1865 and 5 to 7 in 1867. Nothing dated was found.
- **Honduras, 1862–1869**: no rate for the provisional copper. Two sources name it without one: Bucentauro's article and the review of 1909. Swett (1868) has import duties of 40%, three quarters of them payable in government paper, costing about 15% in coin. That is paper, not the copper, and dates to one journey.
- **Looked at for Haiti without result**: Brown (1837), vol. 2, which mentions the depreciation but gives no rate, and 161 documents on Haiti in the US _Foreign Relations_ for 1875–1883, searched by keyword. One (30 April 1880) confirms the 300 to the silver dollar of 1872. A report on Haiti's currency in one of these volumes (p. 449), seen only as a search result, was not found among them; it is in the volume for 1873 (§23).

## 23. Haiti's civil war, Cuba 1899–1914 and the American states (2026-12-25)

The user asked for a monthly or daily series for Haiti in 1867–69, for a further search of the other gaps, and for evidence on
Uruguay 1949–51 and Cuba 1899–1914.

### Haiti, 1867–1869

_Superseded the same day by [§24](#24-haiti-by-month-and-five-colonial-pounds-2026-12-25), which has 20 of the 24 months of 1868–69._

No printed table was found. The _New York Herald_'s letters from Port-au-Prince often end with the price of gold, so the
series was put together from those: 21 readings for 14 of the 34 months, all with their dates, wording and links in [haiti-1867-69.csv](data/haiti-1867-69.csv).

| Month | Gourdes to the silver or gold dollar | | Month | Gourdes |
| --- | --- | --- | --- | --- |
| March 1867 | 30 | | March 1869, about | 130 |
| September 1867 | 34 | | April 1869 | over 300 on the 1st, then 600, 1,200 and 1,500 |
| October 1867 | 31 | | June 1869 | 350 |
| April 1868 | 34 | | August 1869 | 950 on the 10th, 1,000 by the 23rd |
| May 1868 | 37, then 50 by the 18th | | September 1869 | 1,100 on the 28th |
| October 1868 | 100 | | November 1869 | 2,500 on the 10th |
| November 1868 | 105, 110 and 125 | | December 1869 | 4,000 |

- **Values.** 31.8 for 1867 (from March; was 30, D), 57.4 for 1868 (was empty) and 612 for 1869 (was 3,000, the rate at the very end): C, D, D. **Derived**: the geometric mean of the year's months, with the months between two readings filled in proportion.
- **What it leaves uncertain.** Only four months of 1868 have a reading. 1869 moved thirtyfold, so its average says little about any one month; plain averages would be 64 for 1868 and 1,068 for 1869. The jump to 1,500 in April and the 350 of June are from two different letters.
- **Checked** on the page images, except 30, which is the US minister's in 1872. The page text had 105 as "100", 950 as "960", 2,500 as "2,600" and 110 as "lid".
- **Not used:** "Gold is at 2.70 premium" on 18 March 1869, in a Portland (Maine) paper of 29 March. It may mean 270 or 370, and the page image would not load. With 270 in March and the 130 in February, 1869 would be about 654.
- **Also not used:** three undated one-line fillers in other papers, read in the page text only: 600 (13 August 1869), nearly 500 (23 September) and 1,800 falling to 1,200 (16 November). The first two disagree with the letters of the same weeks.
- **Two papers.** This is Salnave's. [Bassett (6 November 1872)](https://history.state.gov/historicaldocuments/frus1873p1v1/d205) has it at 2,000 to the silver dollar and the rebels' at 600. The _Herald_ of 27 January 1870 has 5,000 and 600.

**Haiti, 1818–1825** goes from D to C; 1813–1817 stays D. Bassett says the gourde passed "at par with the American or Spanish silver dollar" under Pétion and in Boyer's first years, though it held a third of the silver. Ardouin and St John agree.
For 1813–1817 Bassett, writing in 1872, is the only support. Against it, Bulmer-Thomas (2012) puts "the exchange rate of the gourde to the dollar" at 3:1 when Boyer reunited the country, citing the Bureau of the American Republics (1892), p. 96, not traced. It equals the coins' silver, so it may be that and not the rate paid: an inference.

### Cuba, 1899–1914

`CUP` is now 1.0989 to the US dollar, C. This revises R-030, which left the years empty because US money was official. That is true, but it was not what Havana reckoned in:

- [Johnson, _The History of Cuba_, vol. 5 (1920)](https://www.gutenberg.org/ebooks/41267): "The Spanish gold dollar (peso oro Espanol), an imaginary coin … weighing 21.13 grains of fine gold … was taken as the standard". Havana, Pinar del Río, Matanzas and Santa Clara used it until the law of 29 October 1914; the eastern provinces used US money. 23.22 ÷ 21.13 is 1.0989 (derived).
- [_The Cuba Review_, 1907](https://archive.org/details/cubareviewbullet05muns): "Spanish gold, worth 91 per cent. at present", which is 1.099.
- [Porter, _Industrial Cuba_ (1899)](https://www.gutenberg.org/ebooks/41463): $66,000 in Spanish gold "equal to $60,000 U. S. currency", 1.10.
- It carries on from the app's own 1.10 for 1898. The step to 1 in 1915 is the new peso, equal to the dollar.
- The _Diario de la Marina_ quoted the rate daily. Search results show 108½ to 110 for 1903–14, but the pages could not be opened (the archive answered "Too Many Requests"), so they are a lead and not evidence.

### Uruguay, 1949–1951

Earlier sections list these as open. They are not: R-014 filled 1945–59 on 2026-12-24 with the average rate paid to exporters (García Repetto, in Zunino 2009, p. 28, read off a chart), C, with the free-market rate in the notes. Nothing changed.

### The American states' pounds, 1784–1793

McCusker's rates end with the war, but the app keeps each pound to 1793. Each state had its own fixed rating of the Spanish dollar (4s 6d sterling). Kelly's [_Universal Cambist_ (1821)](https://archive.org/details/b22012060_0001), p. 353, lists them; Morris (1782) and Jefferson (1784) agree but for Georgia and South Carolina.

| Pounds | Years filled | The dollar | Silver in the pound (derived) | Tier |
| --- | --- | --- | --- | --- |
| New York | 1784–93 | 8s | 62.64 g | C |
| New Jersey | 1784–93 | 7s 6d | 66.81 g | D |
| Pennsylvania and Delaware; Maryland | 1791–93; 1785–86 and 1788–93 | 7s 6d | 66.81 g | C |
| Virginia | 1791–93 | 6s | 83.52 g | C |
| North Carolina | 1784–93 | 8s | 62.64 g | D |
| South Carolina | 1784–93 | 4s 8d | 107.38 g | D |
| Georgia | 1784–93 | 5s (Morris, Jefferson; Kelly has 4s 8d) | 100.22 g | D |

D where the state's paper of the 1780s may have passed below its rating. New York's, also of 1786, is said to have lost little; North Carolina's a great deal. That rests on a secondary account read only in summary, and no dated discount was found. The war years, about 1776 to 1783, stay empty: the paper collapsed, and the ratings would mislead. (Filled on 2026-12-28 with the paper's own value, §26.)

### Nova Scotia, Prince Edward Island and British Honduras before 1789

Their pounds were tied to sterling, whose yearly rates begin in 1789 with none for 1790. The same ratings now go through sterling's silver for
the earlier years and 1790, C: Nova Scotia 1750–88 and Prince Edward Island 1785–88 at 5s to the dollar (Chalmers, pp. 188 and 195), British
Honduras 1784–88 at 6s 8d (p. 140). Chalmers says the Halifax rating underlay the colony's first currency act, of 1787. McCullough (1983, p. 85) dates it to about 1750, "only established by custom", and has it in use until 1842. British Honduras uses 4s 4d sterling to the dollar, as its later rate does; at the usual 4s 6d it would be 4% higher.

Still open:

- **Honduras, 1862–1869**: Young (1925, p. 92, quoted in the [Atlas of Money](https://atlasofmoney.org/entry/hn-moneda-provisional)) says the copper passed at face value at first, then lost value until it was refused. No date or rate. The _Herald_ had nothing.
- **Dominican paper of 1866** (`X-DOT`): no dated rate. A search of the same newspapers for 1866–67 found none.
- **Colonial pounds before 1776**: 21 of the region's currencies still have years without a rate of their own. Most convert by the nearest year's rate, which the app says. Five don't: New Jersey 1704–15, 1722–36 and 1767–73; Maryland 1703–08 and 1710–14; Virginia 1692–1707;
  North Carolina 1712–14, 1716–21, 1730, 1732–34, 1742–44 and 1751–53; and Georgia 1766–67, 1769–71 and 1773–74.

The `financial-history-auditor` checked these changes before they were committed. Its corrections are included: the tiers of Haiti's 1813–17 and 1868 and of New Jersey, the wording of the averages, Kelly's page and McCullough's date for Nova Scotia.

## 24. Haiti by month and five colonial pounds (2026-12-25)

The user asked for the missing months of 1868–69, because a yearly average hides the inflation, and for the next gaps.

### Haiti, 1868–1869, by month

Two Dutch papers, the _Nieuwe Rotterdamsche Courant_ and the _Opregte Haarlemsche Courant_, reprinted merchants' letters from Port-au-Prince in their trade columns, with the price of coffee, logwood and the dollar ("Koers", "Cours", "Goud").
[Delpher](https://www.delpher.nl/) has both. They add 38 readings to the _Herald_'s, and 20 of the 24 months now have one. All are in [haiti-1867-69.csv](data/haiti-1867-69.csv).

| 1868 | Gourdes to the dollar | Tier | 1869 | Gourdes | Tier |
| --- | --- | --- | --- | --- | --- |
| January | 33.0, no reading | D | January | 135 | C |
| February | 29 | C | February | 141 | C |
| March | 32 | C | March | 270 | D |
| April | 35.9 | C | April | 262.5 | D |
| May | 43.5 | C | May | 242.5 | C |
| June | 48.9, no reading | D | June | 340 | C |
| July | 55, Cap-Haïtien | D | July | 1,000 | D |
| August | 66.4, no reading | D | August | 960 | C |
| September | 80.1, no reading | D | September | 1,260 | D |
| October | 96.7 | C | October | 1,925 | C |
| November | 117.5 | C | November | 3,125 | D |
| December | 128 | C | December | 4,000 | C |

- **Method (derived).** A month is the plain mean of its letters, a range counting as its middle. A month without a letter is set in proportion between its neighbours. Only Port-au-Prince counts, except in July 1868. Elsewhere the paper was at another price: 90 to 98 at Cap-Haïtien against 130 on 3–5 December 1868, and 300 in the rebels' ports against 950 to 1,000 in August 1869.
- **The year is now the plain mean of its months**, as in the app's other monthly periods: 32.6 for 1867, 63.9 for 1868 and 1,138 for 1869. §23's geometric means were 31.8, 57.4 and 612.
- **April 1869.** The _Herald_'s 600, 1,200 and 1,500 "in a few days" were a spike. By 8 April the rate was "lager op $ 270 à 290" (down to 270–290), so the spike is in the note and not in the average. The "2.70 premium" of 18 March, which §23 left out, is taken as 270. It may still mean 370: the Dutch letter says the rate had come down, and the _Herald_ has more than 300 on 1 April.
- **September and October 1869.** In the last week of September the _Herald_ has 1,100 and the Dutch letters 1,400 to 1,800. The Haarlem paper's letter of the 25th and the Rotterdam paper's of the 28th are the same one, so it counts once. The letter of 6 October gives 1,400 to 1,500 for the days before the government took back the coffee monopoly, so for September, and 2,000 for its own date.
- **Coin or bills.** "Goud" and "piaster" are coin. "Koers", "Cours" and "Wisselcours" are the exchange, probably bills on Europe, which could be a tenth cheaper: 29 to 30 against 32 at Saint-Marc on 4 March 1868, and 33½ against 38 at Port-au-Prince on 8 April. Coin is used where a letter has both. Most have only one.
- **December 1867 and February 1868.** Gold was 37 to 38 on 9 December, and 29 was asked on 1 February, when a big harvest was arriving. Two figures are left out because their unit is not stated: "Cours $ 536 à 538" (21 December) and "Koers op Frankrijk $ 448" (1 February). [§25](#25-haitis-letters-in-the-kbs-open-file-1866-and-186869-2026-12-25) returns to both.
- **The US dollar** of 1868–69 was paper, worth about three quarters of a silver one. The app has no monthly rate for it, so each month uses the year's average.
- **Read on the page images:** 19 of the 38. The images corrected the page text five times (100, not 100½; 90 to 98; 240 to 250, not 280; 1,400 to 1,800, not 1,100; 448, not 418). The others are from the page text, and the CSV says which. The 8 April 1868 letter (33½, gold 38) is garbled there and its place on the page was not found.
- **How they were read.** About 800 articles were first fetched by script from the KB's resolver. Its robots.txt disallows that, which was noticed only when it answered 429; the script was stopped. The page images were then read in a browser. Do not script it.
- **What would complete it:** January, June, August and September 1868. In June the Cap's letter said no market report was possible. The KB's open file of the papers of 1865–69 was searched next: [§25](#25-haitis-letters-in-the-kbs-open-file-1866-and-186869-2026-12-25).

**The 3:1 of about 1820**, which §23 could not trace, is in the Bureau of the American Republics' [_Haiti_ (1892), p. 96](https://catalogo.academiadominicanahistoria.org.do/opac-tmpl/files/libros/BureauoftheAmericanRepublics-Haiti-1892.pdf): the value of Pétion's and Boyer's pieces "was only about one-third that of the corresponding pieces of American and Spanish coin".
It speaks of the pieces' value and not of a rate, and the coins had a third of the dollar's silver, so this is probably that proportion (an inference). It would then not contradict Bassett's par. 1813–1817 stays D, because Bassett wrote in 1872 and is alone.

### Five colonial pounds before 1776

New Jersey, Maryland, Virginia, North Carolina and Georgia had years with no value, where McCusker found no rate. They now take the middle (the geometric mean, derived) of his rates on either side, D:

| Pound | Years | Silver in the pound before and after |
| --- | --- | --- |
| New Jersey | 1704–15; 1722–36; 1767–73 | 66.83 and 77.97 g; 71.61 and 65.52 g; 69.61 and 65.71 g |
| Maryland | 1703–08; 1710–14 | 100.25 and 83.54 g; 83.54 and 84.16 g |
| Virginia | 1692–1707 | 101.26 g both |
| North Carolina | 1730; 1732–34; 1742–44; 1751–53 | 22.28 and 17.14 g; 17.14 and 12.95 g; 11.14 g both; 83.54 and 66.83 g |
| Georgia | 1766–67; 1769–71; 1773–74 | 102.66 and 102.25 g; 102.25 and 102.41 g; 102.41 and 103.13 g |

Maryland's 1703–08 may hide a single step to the proclamation rate (100 to 84 g; an inference from the two figures). North Carolina's 1712–14 and 1716–21 were left empty here, as its pound fell to under a third between 1715 and 1722. They are filled in [§29](#29-haitis-1903-and-the-last-gaps-2026-12-28).

### Still open

- **Honduras, 1862–69** and the **Dominican paper of 1866**: nothing in the Dutch letters read, the _Commercial Relations_ of 1867 or the US papers.

The `financial-history-auditor` checked the change before it was committed. It found the October 1869 letter misread, the September letter counted twice, and the letters of December 1867 and February 1868 overlooked. Its corrections are above. It took "418" for 41 and a fraction; the page has 448, and another paper has 29 in a letter of the same day.

## 25. Haiti's letters in the KB's open file: 1866 and 1868–69 (2026-12-25)

The National Library of the Netherlands (KB) offers its newspapers of 1865–69 as [one open file](https://www.delpher.nl/over-delpher/delpher-open-krantenarchief/download-teksten-kranten-1618-1879) of 14 GB, `kranten_pd_1865-9.zip`.
As the user decided, it was used, and only what was needed was kept. The server gives parts of the file, so March 1866 to March 1867 and all of 1868 and 1869 were fetched, 8.8 GB, and searched for Haitian ports, with allowance for scanning errors.
The letters found are in the user's library (`R-136/kb-kranten-1865-9/haiti-market-letters.tsv`); the rest was deleted.

### What changed

| | §24 | Now | Tier | Why |
| --- | --- | --- | --- | --- |
| 1866, the year | 22.6, the middle of 1865 and 1867 | 19.5 | D → C | nineteen letters in eleven months |
| 1867, the year | 32.6 | 31.6 | C | 25 to 25½ in January |
| February 1868 | 29 | 30 | C | 31, nominal, on the 24th |
| August 1868 | 66.4, no reading | 60 | D | Cap-Haïtien, 17 August, nominal |
| January 1869 | 135 | 136 | C | 135 to 140 on the 16th |
| March 1869 | 270 | 285 | D → C | 300 on the 23rd at Port-au-Prince |
| June 1869 | 340 | 327 | C | 300 on the 3rd |

- **Still set between their neighbours:** January 1868 (33.5), June (48.9) and September (76.2). No newspaper in the file has a rate for them, so 21 of the 24 months now have a reading. 1868 averages 63.1 and 1869 1,139.
- **March 1869.** "Port au Prince, 23 Maart. Koffij 1400 gourdes … Koers 300 dito" ([18 April 1869](https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010116958:mpeg21:a0092)). So the "2.70 premium" of the 18th, which was read from page text, is much more likely 270 than 370.
- **In 1866 the exchange was quoted per doubloon.** The letter of 23 December has "Cours op Parijs Ps. 400 ⅌ Doubl, Dollars, Ps. 23¼ à 24" ([28 January 1867](https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010528534:mpeg21:a0009)). On 25 September gold was at 18 and doubloons at 292 ([23 October](https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:000010706:mpeg21:a0023)), so a doubloon was 16.2 dollars (derived). On 7 April bills were at 284 and doubloons at 288 ([5 May](https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010389899:mpeg21:a0059)). Bills on Paris cost 1 or 2% more than on London; London's figure is used where a letter has both.
- **§24's two figures without a unit stay out of the averages.** "448" on 1 February 1868 is 28 to the dollar per doubloon, close to the 29 of the same day, which is used. "$ 536 à 538" on 21 December 1867 would be 33½, but may be a misprint for "$ 36 à 38", the rate twelve days before. Neither reading can be proved, and the gold price of 9 December serves the month.
- **1867 has five months with a reading.** April to December 1867 was not fetched.

### Left out of 1866

- 7 June: "228 à 230", on the page image too. It was 296 to 304 a fortnight before and 356 a fortnight after, so it is probably a misprint for 328 to 330.
- 7 April: the _Nieuwe Rotterdamsche Courant_ prints 264, the _Rotterdamsche Courant_ 284. The second is used: it stands beside doubloons at 288, and it was 280 on 23 March and 276 to 278 on 23 April.
- 8 November: "Wissel 19 a 19", per dollar, with the second figure damaged. It agrees with the others.

**Read on the page images:** 17 of the 31 letters added. The other 14, among them 31 on 24 February 1868, 300 on 3 June 1869 ("Koers 300 pCt.") and 340 to 344 on 8 December 1866, are from the page text; the CSV says which.

**Checked by the financial-history auditor** before integration. It found the Rotterdamsche Courant's letters of 1866, which the first search had missed, and the doubt about "536 à 538".

### Nothing found

- **The Dominican paper of 1866:** the papers of March 1866 to March 1867 have no letter from Puerto Plata or Santo Domingo with a rate.
- **Honduras, 1862–69:** in the months fetched (1866 to March 1867, 1868 and 1869) it appears only as a bond.

## 26. Seven American states' pounds in the Revolutionary War, 1775–83 (2026-12-28)

§23 left the war years empty, because the states' ratings of the dollar describe coin and the money in use was paper. After the war each state set by law what its paper had been worth in coin. Those scales give the paper's real value.

### What was added

Paper pounds for one in coin, the plain mean of the year's months (derived):

| | In coin, g of silver | 1777 | 1778 | 1779 | 1780 | 1781 | 1782 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| New Jersey | 66.81 | 2.67 (D) | 5.0 | 21.7 | 54.4, to May (D) | empty | coin |
| Maryland | 66.81 | 2.63 | 5.0 | 21.9 | 66.8 (D) | empty | coin |
| Virginia | 83.52 | 2.63 | 5.08 | 21.3 | 62.6 | 395 (D) | coin |
| Pennsylvania | 66.81 | McCusker | McCusker | 21.9 | coin | coin | coin |
| Delaware | 66.81 | as Pennsylvania | as Pennsylvania | 21.8 | coin | coin | coin |
| North Carolina | 62.64 | 1.86 | 4.23 | 15.7 | 94.3 | 420 (D) | 800 (D) |
| South Carolina | 15.42 | McCusker | 3.62 | 15.1 | 46.0, to 10 May (D) | empty | empty |
| Georgia | 100.22 | 1.71 | 5.14 | 34.3 | 115, to May (D) | empty | coin |

C unless marked. All the months are in [state-scales-1777-82.csv](data/state-scales-1777-82.csv), and the code is `scripts/data/sources/state-scales.ts`.

- **1775–76** (1776 for the Carolinas and Georgia) are at the old rating (D). Bullock dates the paper's fall from the middle of 1776, so 1776 may be too high.
- **The return to coin** is D: 1782–83 for New Jersey, Maryland and Georgia, and 1783 for the Carolinas. The jump from the paper years is a change of money, not a recovery, and each note says so.

### Sources

- **New Jersey:** [Acts of the Council and General Assembly](https://archive.org/details/bim_eighteenth-century_acts-of-the-council-and-_new-jersey_1784) (1784), pp. 160, 188, 204 and 246–248. On the page images, but for p. 204.
- **Virginia:** Act of November 1781, chapter XXII, Hening, [Statutes at Large 10](https://archive.org/details/statutesatlargeb10virg) (1822), pp. 471–473, for "all debts and contracts entered into or made in the current money of this state or of the United States". On the page images. Its 60 months agree with Phillips, p. 208.
- **North Carolina:** Laws of 1783, chapter IV, [State Records 24, p. 485](https://docsouth.unc.edu/csr/index.php/page/p24-485), "the only scale to determine the value of the depreciation of the paper currency of this State". A transcription, not a page image. Its 58 months from March 1777 to December 1781 agree with Phillips, who leaves out its column for 1782.
- **South Carolina:** Ordinance 1185 of 1783, [Statutes at Large 4](https://archive.org/details/statutesatlargeo04edit), pp. 563–564. It averages a table by the prices of rice, indigo and enslaved people with a British one. On the page image.
- **Georgia:** Act of 17 February 1783, [Digest of 1800](https://archive.org/details/digestoflawsofst1800stat), pp. 266–271, by the day. The 15th of each month is used. On the page images.
- **Pennsylvania, Delaware and Maryland:** [Phillips](https://archive.org/details/continentalpaper00phil) (1866), Appendix D, pp. 206–208. On the page images. The original acts were not read.

### Decisions

- **New Jersey has two scales.** That of 6 January 1781, for soldiers' pay, also serves for taxes. That of 25 December 1781, for private debts, puts the paper at par until September 1777 and gives 1.07, 3.45, 15.9 and 64 for 1777–80 (derived, at mid-month). The first is used: it is close to Pennsylvania's and Maryland's scales, and so to the market in Philadelphia. The notes give the second. The table of 22 June 1781, which the December act repealed, is not printed in the 1784 edition.
- **Phillips's odd New Jersey entries for early 1777** ("1.20", "1.10 or 1.9", "2.10") are not used. They may be fractions over par (a twentieth, a tenth), which would make that year 2.05.
- **New Jersey stops in May 1780 and Maryland in 1780.** The scales are for Continental money. New Jersey's act of June 1781 applied one to debts "payable in the Current lawful Money of this State" only if made before 9 June 1780. In May 1781 Maryland's own new bills stood at 7 for one and Continental money at 280 (Phillips, p. 208).
- **For Pennsylvania, Delaware and Maryland** the state's own bills are taken to have passed like Continental money. That is an inference, and the notes say so.
- **South Carolina's 1777** keeps McCusker's rate. The ordinance starts in April and would give about 1.4 for the year, against McCusker's 1.14.
- **Pennsylvania and Delaware** have rates in coin beside their paper. Their notes for 1780 now give the paper's mean: Pennsylvania 63; Delaware 56.6, January to July.
- **Virginia follows its paper in 1777–81**, as the user decided on 2026-12-28 after the first seven states were added. McCusker's rates for those years (83.2 to 86.5 g) are for the pound in coin, and set Virginia apart from its neighbours by a factor of up to 395. Virginia's own act names "the current money of this state", so no inference is needed. The coin rates stay for 1776 and from 1782, when the paper no longer passed. Tobacco's prices in Virginia pounds already leave out 1776–81.
- **Two states' pounds can still differ by a factor of 60 or more in one year:** New York's is in coin throughout, and Pennsylvania's and Delaware's are in 1780–81. The paper pounds' notes warn of New York's.
- **The mean weights the worst months.** Where the paper halved within a year, the note gives the first and last months.

**Checked by the financial-history auditor** before integration. Every monthly figure matched its page. It found North Carolina's act with its column for 1782, which the first draft had shown in coin, and the parting of Continental and state money in 1780–81, for which the draft had used the Continental scale. New Jersey's and Virginia's acts were found after the audit and were not part of it; it had checked Virginia's yearly means from Phillips.

### Still empty

New Jersey, Maryland and Georgia in 1781, and South Carolina in 1781–82: no rate for the state's own money was found.

## 27. Honduras's copper money, 1832–62 (2026-12-28)

The real (`X-HNR`) had no rate at all, and the peso (`X-HNP`) none before 1870. Earlier passes had read one page of Dunlop for the silver (p. 323) and missed the copper on the page before.

### What was added

Copper for one in silver. The silver dollar is the app's Central American one: 23.85 g to 1846, then 22.86 g, carried forward from 1858 to 1862.

| Years | Copper for one | Tier | Source |
| --- | --- | --- | --- |
| 1832–38 | by its silver, 1.68 g a real | D | a decree of 1832 ordered half silver ([Lazo](https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/202/RUNAH190902.pdf?sequence=2&isAllowed=y), p. 72); by about 1837 it had lost half its value inland ([Vera](https://archive.org/details/apuntesparalahis00vera) 1899, p. 224) |
| 1839–43 | 2.4 (2 to 3) | E | geometric mean of the rates on either side (derived) |
| 1844–46 | 3 | D | [Dunlop](https://archive.org/details/travelsincentra00dunlgoog) (1847), p. 322: "fallen to a third of its nominal value" |
| 1847–52 | 6 (3 to 12) | E | geometric mean (derived) |
| 1853 | 12 | D | [Squier](https://archive.org/details/notesoncentralam00squi) (1855), p. 229 |
| 1854 | 14 (12 to 17) | C | [Scherzer](https://archive.org/details/durchdiemittel00sche) (1857), p. 325: what he was paid at Comayagua |
| 1855 | 16 (12 to 32) | D | [Wells](https://archive.org/details/explorationsadve00inwell) (1857), p. 567: "from 15 to 17" |
| 1856 | 17.9 (12 to 32) | E | geometric mean (derived) |
| 1857–58 | 20 (15 to 64) | D | [Squier](https://archive.org/details/statescentralam00squigoog) (1858), p. 271 |
| 1859–62 | 64 (from 20) | D | [Heritage Auctions](https://coins.ha.com/itm/honduras/world-coins/honduras-republic-bronze-proof-pattern-8-pesos-1862-t-a-/a/3032-25211.s), sale 3032 (2014), lot 25211 |

The peso takes the same 64 for 1862 (D). All were read on the page images, but Heritage's, a web page.

### Decisions

- **The copper peso of 1862 was not a silver peso.** The encyclopedias say only that a peso replaced 8 reales. Both were counted in the provisional money: Heritage says the coins' "denominations … are stated in Moneda Provisional". That explains a copper coin of 8 pesos, worth about one silver real.
- **Heritage's 64 names no source.** It says "by the late 1850's", but Squier has 20 in 1858, so it is used only from 1859. It is kept because the coins of 1862 fit it. A Honduran website has "ocho pesos hondureños de 1862" at about a real, also without a source, and may be repeating it.
- **Wells gives two figures.** On p. 567 the copper dollar rates "from 15 to 17" to the silver one. On p. 570 the coins "originally passed at the rate of sixteen to a silver dollar" and "have now depreciated to half that nominal value", which would be 32. The first is used, since Scherzer and Squier are near it. The second is the bottom of the range.
- **Squier's stock of copper in 1858** ("$1,500,000 in nominal value, equal to $750,000 in silver") would be 2 for one. It contradicts his own rate in the same paragraph and is probably a misprint for $75,000 (an inference).
- **1832–38 goes by silver**, since no dated rate was found. Vera's half agrees with it. Wikipedia has a third silver, not half.

### Still empty

- **The peso, 1863–69.** Lazo (p. 73) says the copper was accepted at first, then lost value and went out of use. No rate was found in the US consular reports of 1862–68, searched by keyword in poor scans. The nickel money of 1869 passed at its face, at 100 for one within a month, then at 500: too unsteady for a yearly value.
- **Not read:** Castillo Flores's history of Honduras's coins (1974), which a dealers' newsletter of May 2013 cites. The newsletter refuses scripts, and a collectors' forum on the coins of 1853–62 has a bot check.

**Checked by the financial-history auditor** before integration. It confirmed the quotations and the arithmetic, and found Squier's rate of 1858 and Vera's passage. The first draft had 64 from 1857.

## 28. The Demerara guilder, 1809–37, and Haiti's gourde, 1884–89 (2026-12-28)

### Demerara and Berbice guilder (`X-GYG`), guilders to the pound sterling

Chalmers gives rates for some years only. All 21 missing years now have a value, and three older rows are corrected.

| Years | Guilders | Tier | Source |
| --- | --- | --- | --- |
| 1809–11 | 13.9 (12.86 to 15) | D | geometric mean of 1808 and 1812 (derived) |
| 1812 | 12.86 (to 13) | D | [Royal Gazette](https://www.vc.id.au/edg/18120225edrg.html), 25 February 1812, an almanac's table: "4 s 8 d. the Spanish Dollar … at f 3 the Dollar" (240 ÷ 56 × 3, derived) |
| 1813 | 12.5 (to 13) | C | [Royal Gazette](https://www.vc.id.au/edg/18130306edrg.html), 6 March 1813, a proclamation: bills taken for taxes "at the rate of f 12 10 to the pound sterling, until further notice" |
| 1814 | 12.25 (12 to 12.5) | D | geometric mean of 1813 and 1815 (derived) |
| 1815 | 12 | C | [Dalton](https://archive.org/details/historybritishg01daltgoog) (1855), vol. I, p. 327, the colony's salaries: "800l. Exchange, 12 guilders to the 1l." = 9,600 |
| 1817–20 | 13 (12 to 14) | D | geometric mean of 1816 and the early 1820s (derived) |
| 1821–24 | 14 (13¾ to 14¼) | D | Chalmers p. 131, the governor in 1825: "for several years … the medium being therefore 14" |
| 1828, 1830 | 14.44, 14.81 | D | geometric means of the years on either side (derived) |
| 1832 | 16.5 (15 to 18) | D | [Martin](https://archive.org/details/historyofbritish02mart) (1834), pp. 133–134: "ranged as high as 16.10", 16 guilders 10 stivers. A peak, so the average was probably lower |
| 1835 | 13.5 (13 to 14) | D | geometric mean of Martin's 14 and Chalmers's low of 13 (derived) |
| 1836 | 13.75 | C | [Martin](https://archive.org/details/statisticsofcolo00mart_0) (1839), p. 134, from the Blue Book: 13 guilders 15 stivers on 31 December |
| 1837 | 14.12 (13¾ to 14½) | D | geometric mean of 1836 and 1838 (derived) |

Older rows corrected:

| Year | Was | Now | Why |
| --- | --- | --- | --- |
| 1829 | 14.54, C | 14.625, C | Chalmers p. 133 prints 14½ to 14¾. The first figure had been read as 14⅓ |
| 1833 | 18, C | 18 (16.5 to 18), D | Martin, writing at the time, has no more than 16½ |
| 1834 | 13, D | 14, C | Martin: "it is now at 14 f. per £." Chalmers's 13 came "shortly after 1833" with the compensation money, which was paid from August 1835 ([Bank of England](https://www.bankofengland.co.uk/working-paper/2022/the-collection-of-slavery-compensation-1835-43), Working Paper 1,006, PDF p. 7) |

- **"f 12 10"** is 12 guilders 10 stivers, 12½, as a guilder had 20 stivers. The issue of [13 March](https://www.vc.id.au/edg/18130313edrg.html) says the same in words: "altered the Rate of thirteen, to twelve guilders ten the pound sterling". The 13 was fixed on 29 January and published on [6 February](https://www.vc.id.au/edg/18130206edrg.html).
- **The newspaper.** John Wilmer's transcripts at [vc.id.au](https://www.vc.id.au/edg/transcripts.html) cover 1793–1817 with gaps. The site's `robots.txt` allows the pages. The text of 731 issues (1808, 1810–13, 1815–17 and one each of 1830 and 1831) was searched, by patterns and not line by line. A sterling rate was found only in the issues of February 1812 and February to May 1813. In [April](https://www.vc.id.au/edg/18130420edrg.html) and May 1813 money was sent to London at the same 12½. Bills usually went by sealed tender ("the highest Exchange offered will be preferred"). The film itself was not seen.
- **The Spanish dollar at three guilders** (Dalton, vol. I, p. 368) gives a pound only with a sterling price for the dollar. The almanac's 4s 8d is used for 1812. No such table was found for 1809–11.
- **Nothing found** in Rodway's _History of British Guiana_ (vols. I and II) or Netscher (1888).

### Haiti's gourde (`HTG`), gourdes to the dollar

| Years | Gourdes | Tier | Source |
| --- | --- | --- | --- |
| 1884 | 1.03 | D | the par of 5 francs, one more year. The state's first paper of its own now circulated; the Bank bought it back and "évita une trop grande dépréciation" ([Deléage](https://manioc.org/sites/default/files/2024-02/haitien188_0.pdf) 1887, p. 183) |
| 1885 | 1.45 (1.275 to 1.65) | D | geometric mean of Deléage's two premiums, p. 183: "jusqu'à 65 0/0", then "27 ou 28 0/0" |
| 1886 | 1.41 (1.275 to 1.55) | D | geometric mean (derived) of the 27½% and of his "trois mille gourdes (environ … dix mille francs)", p. 57. [F. Marcelin](https://archive.org/details/hatietsabanquen00marcgoog) (1896), p. 55, has a "change très élevé" in April |
| 1887–89 | 1.35 (1.275 to 1.5) | D | geometric mean of the 27½% and of February 1890, 43% (F. Marcelin, quoted by [L.-J. Marcelin](https://archive.org/details/hatisesguerresc00marcgoog) 1892, p. 86). F. Marcelin, p. 57, on 1886–92: "souvent montait jusqu'à 50 0/0" |

- **The scanned text of F. Marcelin, p. 57, has 30%; the page has 50%.** The premiums were read on the page images; Deléage's p. 57 in the scanned text.
- **Dollars or francs.** The sources give a premium on _exchange_, without saying on which money. It is taken on the American dollar, as for 1890–1918. If it was on the franc, the gourde was about 3% lower.
- **The dates are loose.** Deléage gives none for the fall to 27 or 28%; L.-J. Marcelin puts it in 1885. The 43% of 1890 followed a civil war, so 1887 may be too high and 1889 too low.
- **Two issues of paper.** The notes voted in October 1884, still being engraved then ([FRUS 1885](https://history.state.gov/historicaldocuments/frus1885/d340), document 340), were the second issue, of 1885.
- **1903 stayed empty here;** it is filled in [§29](#29-haitis-1903-and-the-last-gaps-2026-12-28). The US consul has gold "rising from 150 to 600 per cent" that year, 2.5 to 7 gourdes. No dated reading was found in American newspapers, the 1903 trade bulletins, Dalbémar (1913), Firmin (1905) or Marcelin.
- **Not read:** Gallica's _Documents pour l'histoire d'Haïti. Révolutions de 1888–1889_, which refuses scripts, and Châtelain's _La Banque nationale_ (1954).
- **Suriname, 1803–05, 1808–10 and 1815** (estimated in §29), was not searched again: R-129 had read its newspaper by eye. The Demerara papers give no Surinam rate either.

### Saint-Domingue's livre (`X-HTL`), 1796–1800

No new source. The par of 150 livres to 100 livres tournois was already carried through 1790–95 and 1801–13 at tier D. The years between were empty only because the app had no French money for them, and it now has the franc from 1795. They take the same par, with the franc at 81/80 livre: 8.12 livres to the dollar (derived). That is close to the island's own rating of the Spanish dollar, 8 livres 5 sous. No market rate is known, and every note says so.

### Checks

**Checked by the financial-history auditor** before integration, and its points checked again here on the pages. It found the rates of 1812 and 1815, the misread fraction of 1829 and the date of the compensation money, and showed that Haiti already had state paper in 1884 and that the value for 1886 was too low. Saint-Domingue's five years were not part of the audit.

## 29. Haiti's 1903 and the last gaps (2026-12-28)

### Haiti's gourde (`HTG`), 1903 and 1901

[_Le Nouvelliste_](https://dloc.com/UF00000081), Port-au-Prince's daily, printed the premium on American gold several times a week. The Digital Library of the Caribbean has 297 issues of 1903, with the scanned text of each page as a public file.

| Year | Gourdes to the dollar | Tier | Source |
| --- | --- | --- | --- |
| 1903 | 2.59 (2.35 to 2.92) | C | 53 quotations, at least two a month, read on the page images. The mean of the twelve months' means is a premium of 158.6% (derived) |
| 1901 | 2.24 (was 2.25, D) | C | Paul Dreyfus in _L'Économiste français_, 7 February 1903, [reprinted](https://dloc.com/UF00000081/12763) on 12 March 1903, p. 2: "la prime sur l'or américain a varié pendant la même année de 101,25 à 140 65 %, soit une moyenne de 123 3/4 %" |

| Month of 1903 | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Premium, % | 138 | 155 | 175 | 153 | 151 | 163 | 173 | 149 | 144 | 159 | 179 | 165 |

- **The readings** are in [haiti-1903.csv](data/haiti-1903.csv), each with its issue and page.
- **A premium, not a price.** On 7 January the paper turns 300,000 gourdes "à 20 % de prime" into 250,000 in American gold. On 28 February drafts on France at 166½% are "2 à 2 3/4 % de prime" above gold at 160%, which works only for premiums.
- **Dreyfus's other averages are partly misprinted:** "118 3/4 en 1890, 172 1/4 en 1896 et 112 1/4 en 1900". 172¼ is the Mint's 1899, and 1890 was nearer 18¾ (an inference). He warns that Haitian statistics deserve little trust. The Gonaïves consul's 125% bears out 1901.
- **The consul's "from 150 to 600 per cent" describes 1904.** By the scanned text of the same paper, the premium was 152 on 28 January 1904, 265 in April and 600 on 8 October. The year 1903 closed at 143, and the Mint has 135 as 1904's lowest.

### North Carolina's pound (`X-NCC`), 1712–21

| Years | Paper pounds to £100 sterling | Silver | Tier | Source |
| --- | --- | --- | --- | --- |
| 1712 | 133⅓ | 83.52 g | D | [Colonial Records IV](https://archive.org/details/colonialrecordso04nort), p. 576, the governor's account of about 1740: "supposed to be equal in value to so much proclamation money and past as such for some small time" |
| 1713–14 | 222 | 50.11 g | D | the same: "This last emission depreciated the value of the whole about 40 ⅌ cent." 1714 keeps 1713's value |
| 1716–20 | 236 | 47.25 g | D | geometric mean of 222 (1713) and 250 (1721), derived. Governor Eden, 17 January 1717 ([Colonial Records II](https://archive.org/details/state-records-north-carolina_1713-1728_2), p. 270): "at a vast discount" |
| 1721 | 250 | 44.54 g | D | John Urmston, 5 February 1720/1, II pp. 416–417: "my creditors were obliged to take parish pay with the advance of £150 ⅌ Ct in lieu of Stg money" |

- McCusker's 150 for 1715 is the rate of that year's act, not the market's. It is now D, says so, and isn't used for the years after it.
- 1714 and 1721 may be too high: more paper was issued in 1714, and the next rate, for 1722, is 500.
- The account of 1740 has the bills "depreciated nigh 8 ⅌ cent" by 1722. It is so printed, and doesn't fit the five for one it gives next. Bullock (1900) doubts it too. It isn't used.

### New Jersey and Maryland, 1781

| State | Paper for one in coin | Silver | Tier | Source |
| --- | --- | --- | --- | --- |
| New Jersey | 2 | 33.41 g | D | _New Jersey Gazette_, 23 May 1781 ([Documents, 2nd ser., vol. 5](https://archive.org/details/ser2newjerseyrev05newjuoft), p. 251): "already at two or more for one in hard money" |
| Maryland | 3.47 | 19.27 g | D | [Behrens](https://archive.org/details/IA41541116_0028) (1923), p. 74, the law for the taxes of 1782: "one pound six shillings of the emission of 1781, 'red money,' for one dollar of specie", the dollar being 7s 6d (derived) |

- Both are the state's own new bills. The rows to 1780 follow Continental money, which was then failing, so the jump is a change of money.
- **Maryland's range is wide:** at par in the summer, 2 for one three months later, and £500 for £100 of goods at Frederick in November. Phillips (p. 208) has "280 or 7 state dollars, for one of specie" in May and June. Behrens also has the "Continental State" bills at 3 for one.
- **Georgia in 1781 and South Carolina in 1781–82 stay empty.** British forces held the capitals, and no rate for the states' own money was found.

### Suriname's cards (`X-SRC`) and the Dominican paper (`X-DOT`)

All D, and every note says that no rate for the year was found.

| Years | Value | How |
| --- | --- | --- |
| Suriname 1803, 1804, 1805 | 14.8, 17.4, 20.4 guilders to the pound | an even yearly fall from 12.6 (1802) to 24 (1806), derived |
| Suriname 1808, 1809, 1810 | 28.5, 33.9, 40.4 | the same from 24 (1807) to 48 (1811) |
| Suriname 1815 | 122 to 100 Dutch guilders | geometric mean of Lans's 120 (1814) and Wolbers's 125 at the handover of February 1816 (p. 625) |
| Dominican paper 1866 | 2.67 to the silver peso | geometric mean of face value (October 1865) and 7.14 (October 1867). García, vol. 4, p. 78: a decree of 14 April took the treasury notes for duties "al precio corriente de la onza el día del pago", so they had probably left their face value |

- **Beyer** ([1823](https://archive.org/details/bub_gb_7nk6AAAAcAAJ), p. 64) says that after the second British occupation the cards "fiel … auf 48 fl. pr. Pf. Sterl.", which supports the direction to 1811. He also has them rise only once the Dutch were back, to 150 in 1816, against the 120 and 125 above. 1815 may therefore be too high in value. He gives no year for the 48.

### Searched without a rate

- **Honduras's peso, 1863–69:** Swett's _A Trip to British Honduras, and to San Pedro_ (1868) has American silver at full value there, but says nothing of the copper. Leiva's manifesto (1875) doesn't mention money (by its scanned text). The first results of a full-text search of dLOC gave nothing. Castillo Flores (1974) is still unseen.
- **Suriname:** the first results of the same search.
- **New Jersey:** two papers on state money after 1780, at the Minneapolis Fed and the NBER, refuse scripts and were not read. Rates of 1.25 to 5 for one in 1780–83 are quoted from the first (a search extract, unverified).

### Checks

**Checked by the financial-history auditor** before integration, and its points checked again here on the pages. It confirmed the quotations, the arithmetic and 19 of the first 48 readings for 1903. It found the five extra readings, the French review behind 1901's average, Phillips's 7 for one, and the April decree. The first draft had North Carolina at 194 for 1716–20, from the law's rate of 1715.

## 30. New England's paper pounds, 1703–64 and 1777–80 (2026-12-28)

The pounds of Massachusetts (`X-MAC`), Connecticut (`X-CTC`), Rhode Island (`X-RIC`) and New Hampshire (`X-NHC`) rested on three or four rates for the whole of the paper money's fall, joined by estimates. They now have a value for each year. The war years are in paper, like the other states', and so are Rhode Island's last paper years, 1786–89.

### 1703–64, by the price of silver

The sources give what an ounce of silver cost in the bills. The ounce is taken as coined silver "of sterling alloy", as the bill of 1737 puts it (Felt, p. 93), so 28.77 g fine. London exchange agrees: 550 in 1741 beside silver at 28s (Davis, p. 369). A pound held 28.77 × 20 ÷ the price in shillings (derived). Where a year has several prices, the plain mean is taken (derived). All the readings: [new-england-silver-1703-64.csv](data/new-england-silver-1703-64.csv).

| Pound | Years | Tier | Source |
| --- | --- | --- | --- |
| Massachusetts | 1703–38 | C | the book of Edward Winslow, sheriff of Suffolk county, in [Davis](https://archive.org/details/currencybankingi01davi) (1901), p. 368 |
| | 1739, 1744–47 | C | Thomas Hutchinson's notes, in Davis, p. 370 |
| | 1740–42, 1749 | C | [Felt](https://archive.org/details/historicalaccoun00feltuoft) (1839), p. 135 |
| | 1743, 1748 | D | New Hampshire's prices |
| New Hampshire | 1710–50 | C | [Belknap](https://archive.org/details/historyofnewhamp03belkuoft) (1813), vol. 3, p. 168, by the ounce |
| | 1751–64 | C, D for 1761–63 | the same, by the Spanish dollar |
| | 1709, 1727 | D | Massachusetts's price |
| Rhode Island | 1710–50 | D | Massachusetts's prices |
| | 1751–62 | C | the colony's own table of June 1763 for its courts, in [Potter and Rider](https://archive.org/details/PaperMoneyOfRhodeIslandPotter1880) (1880), p. 100, by the Spanish dollar |
| Connecticut | 1709–52 | D | Massachusetts's prices |
| | 1753–54 | D | 58s 8d an ounce, the act of March 1755, in [Bronson](https://archive.org/details/historicalaccoun00bron) (1865), p. 73 |

**Choices made**

- **Felt is set aside for 1747–48.** He has 37s to 40s for 1746–48. Hutchinson has 50s, 55s and 60s in 1747, and Belknap 55s to 60s. For 1748 only Belknap is against him.
- **1743 is New Hampshire's 31s, D.** Felt has 28s for 1741–44, but Hutchinson has 30s in 1744. Hutchinson's figures are later notes, in his almanac for 1770.
- **Connecticut and Rhode Island follow Massachusetts, D.** Bullock (p. 209) calls the four colonies' bills to 1749 "a single currency, subject to a uniform rate of depreciation".
- **Governor Ward's prices are in the notes, not the values.** His letter of January 1740 (Potter and Rider, p. 55) gives Rhode Island 8s in 1710, 12s in 1715, 16s in 1721, 18s in 1728, 22s in 1731, 25s in 1733 and 27s in 1738 and 1740. In 1715 that is a third above Winslow. They are round and looking back, and Winslow's book was kept year by year.
- **Connecticut's 58s 8d is probably too strong for 1753–54.** In 1755 accounts took eleven of old tenor for one of lawful money (Bronson, p. 74). Bronson makes that 88s an ounce, but by reckoning lawful silver at 8s, not its 6s 8d.
- **New Hampshire in 1763 follows Belknap** (120s to 140s a dollar for 1761–63), the price paid, over the £25 to £1 sterling of an assembly grant (Bullock, p. 254).
- **Rhode Island in 1762 is 140s a dollar**, or 23⅓ old pounds to one lawful. This replaces Wikipedia's 26⅔ and agrees with Bullock's "finally sank to 23 for 1" (p. 39).
- **Connecticut's old tenor went at 8½ to 1 lawful**, 51s for 6s in the act of March 1755 (Bronson, p. 73). This replaces Wikipedia's 7.33.

**A correction:** New Hampshire's rows had taken the ounce as pure silver. They were 8% too high.

### 1777–80, by the scales of depreciation

These years were shown in coin, at 6s to the dollar. The other states' pounds are in paper, and the user chose paper for Virginia's (§26), so New England's now follow the same rule. In 1781 they return to coin.

| Pound | 1777 | 1778 | 1779 | 1780 | Tier | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Massachusetts | 1.67 | 4.40 | 15.0 | 57.2 | C | the state's law, in Felt, p. 196 |
| New Hampshire | 1.66 | 4.40 | 14.9 | 53.6 | C | Belknap, p. 169 |
| Rhode Island | 1.67 | 4.40 | 15.0 | 57.2 | D | Massachusetts's months; the state's own law, in Potter and Rider, pp. 114–115, nearly matches in those it gives |
| Connecticut | 1.05 | 3.23 | 15.1 | 38.3 | D | the state's law of October 1780, which took Congress's table: Bronson, pp. 128 and 135 |

- The figures are paper pounds for one in coin, the mean of the months (derived). The months are in [state-scales-1777-82.csv](data/state-scales-1777-82.csv).
- **Connecticut's is too kind to the paper.** Bronson (p. 128): "The depreciation was usually much greater than is stated."
- Felt and Belknap differ in three months: November 1778 (543 and 545), May 1779 (1,125 and 1,215) and December 1779 (2,593 and 2,393). The 1,125 and the 2,393 look like misprints. Each state keeps its own source's figure.
- **The first of the month.** Rhode Island's law gives values for the first day of each month, moving evenly to the next. Averaging those, as is done here and in §26, understates the fall. Taken at mid-month, 1777–79 would be about 1.76, 4.57 and 15.9 for one, not 1.67, 4.40 and 15.0.
- **1781 in coin** is an inference for Massachusetts, Connecticut and Rhode Island, whose scales run on into that year. Belknap (p. 169) has New Hampshire's dollar at 6s from 1781.

### Rhode Island's paper of 1786

The state's last paper money was legal tender until September 1789. It fell from 9s to 90s for 6s in coin, by the Assembly's scale (Potter and Rider, p. 130). The pound was shown at its full value in coin.

| Year | Paper for one in coin | Silver | Tier |
| --- | --- | --- | --- |
| 1786 | 2.67 | 31.32 g | D |
| 1787 | 5.56 | 15.03 g | D |
| 1788 | 7.51 | 11.13 g | D |
| 1789 | 12.50 | 6.68 g | D |

Straight lines are drawn between the scale's eight dates, and the months averaged (derived). 1786 is July to December, and 1789 January to July. From 1790 the pound is in coin again. New York's and North Carolina's paper of these years stays in their notes, as no such scale was found for it.

### Not used

- **The new bills of 1780–81** ("new emission") have their own currency in the app.

### Checks

The financial-history auditor read every page used here on the images and compared all the figures. It found one misread (Felt's 543), the two wrong Connecticut figures now corrected above, Ward's letter and the scale of 1786. It did not see Bullock, Chalmers or the Wikipedia copies.

## 31. Virginia's tobacco money, the Bahamas and Dominica (2026-12-28)

A search for dated rates to replace the longest stretches that were empty or rested on an estimate between two distant rates.

### Virginia's tobacco (`X-VAT`), 1711–38 and 1776–80

These were empty: Menard's advice to use Maryland's price stops in 1710, and the war's prices are in falling paper. The Virginia pound has been in that paper for 1777–81 since the user chose it (§26), so the two now go together.

| Years | Price a hundredweight | In | Tier | Source |
| --- | --- | --- | --- | --- |
| 1711–13 | 8s 1d to 8s 4d (from 2s 6d) | sterling | D | Maryland's probate prices, carried on from 1710; the cheap end from the [Journal of the Board of Trade](https://www.british-history.ac.uk/jrnl-trade-plantations/vol3/pp186-196), vol. 3, pp. 189–190 |
| 1720 | 12s 6d (1½d a pound) | sterling | D | Captain Hyde: [the same](https://www.british-history.ac.uk/jrnl-trade-plantations/vol4/pp204-214), vol. 4, p. 210 |
| 1731 | 12s 6d (10s to 15s) | Virginia's money | D | William Nelson, remembering in 1770: [_William and Mary Quarterly_ VII](https://archive.org/details/williammarycolle07tyle/page/n39), p. 27 |
| 1732 | 10s (to 12s 6d) | the same | D | the act for witnesses' allowances: [Hening](https://usgenwebsites.org/vagenweb/hening/vol04-18.htm), vol. 4, p. 353 |
| 1736 | 15s (to 16s 8d) | the same | D | the act for a burnt warehouse: [Hening](https://usgenwebsites.org/vagenweb/hening/vol04-27.htm), vol. 4, p. 534 |
| 1776 | 21s (10s to 22s) | the same | D | Colonel Cabell's diary, in Brock, p. 222; the cheap end from a letter, p. 223 |
| 1777, 1778, 1779, 1780 | 34s, 70s, 400s, 1,000s | the same, in paper | D | the same, p. 224 |

- **Between 1713 and 1739** the app estimates the other years (E). It only joins prices in the same money, so the sterling prices of 1711–13 and 1720 are entered in Virginia's, at £110 and £111.60 to £100 (derived). Those are the app's Virginia series, from McCusker. The 1720 figure is midway between its neighbours, so it may be interpolated there.
- **1711–13 follow Maryland**, as 1705–10 do. In November 1716 the Board asked what public tobacco had sold for in 1705–13. Colonel Hill had given 2s 6d to 6s a hundredweight. Read's highest was 4s 6d, and he had bought a lot of quitrent tobacco at 3s. Stanheard sold tobacco he had picked out himself for more, but named no price. So 2s 6d is the range's cheap end for 1705–13.
- **1720** has a second witness: Micajah Perry gave about 1¾d with the charges there, on 16 September.
- **1731 is a memory**, 39 years old, and "about". Nelson doesn't name the shillings. Virginia's are taken (inference): in April 1770 he gives the local price and then the exchange. Gray (1933, p. 270) prints the figure without saying it was remembered.
- **1736 is the rate for transfer notes and loose tobacco.** Whole hogsheads of crop tobacco were paid at 2d a pound.
- **1781 stays empty.** Cabell has 2,000s, but the state's scale runs from 75 for one in January to 1,000 in December, and no month is given. 1780 is in paper and 1782 in coin, so nothing can be estimated between them.
- **1780 has a conflicting line.** The same page of Brock has tobacco at Richmond going from £30 a hogshead in January to £75 in December. At about 1,000 lb a hogshead that is 60s to 150s a hundredweight. If a hundredweight was meant, it is 600s to 1,500s, on both sides of Cabell's 1,000s (inference).
- **Not used:** the sale accounts of 1736–37 (_Virginia Magazine_ XXIII, pp. 164–167), which Gray (p. 272) makes 12s to 15s a hundredweight. They are net proceeds in London, in sterling. Also Thomas Ludwell's two hogsheads of 1723/4, which "yielded only 40 shillings net" (Gray, p. 269), and tobacco "rated at 3 pence" in 1738 (Gray, p. 272). Gray cites _Virginia Magazine_ XIV, p. 189, for that, but it wasn't found there.

### The Bahamas pound (`X-BSC`), 1722–28 and 1745–49

One rate, of 1700, stood before 1750. Governor Phenney's reports give the piece of eight ("8/8", eight reals) in the 1720s.

- **September 1722:** "2758 ps. of 8/8 or £551 12s. sterl., which is the exchange by which we all receive and pay" ([vol. 33, no. 284](https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol33/pp138-152)). That is 4s each (derived).
- **January 1726:** "ps. of 8/8 at 4s. sterl. p. piece of 8/8" ([vol. 35, no. 19](https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol35/pp1-19)).
- **1728:** the governor put the revenue at 367 pieces. The treasurer's receipts of the year, £65 4s 6d and £8 3s 6d, are £73 8s: 4s each (derived). They leave out £31 2s 3d brought forward ([vol. 36, no. 623](https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol36/pp322-327)).

So the pounds of the public accounts look like pounds sterling: 1.00, D, an inference. **What this doesn't show** is a local rating: other accounts of these years are kept in pieces of eight, and how many local shillings a piece passed for isn't recorded. It was about 5s in 1700. If that still held, the pound was worth a fifth less than is shown.

For 1745–49 the rating of 1750 is carried back, D: Chalmers (p. 162) presumes that the act of 1750 "merely re-enacted" a lost one, passed at an assembly begun on 21 February 1744, taken as old style. 1729–44 stays an estimate.

### Dominica's pound (`X-DMC`), 1825–39

The doubloon at £8: 2.50, D. Chalmers (p. 78) says the proclamations of 1838–40 kept "its existing currency ratings", so £8 was in use before Dominica's of 1840. It goes back to 1825 by the British shilling, rated at 2s 3 9/13d currency (p. 77) under the Order that put the dollar at 4s 4d. That makes the dollar 10s and 16 of them £8 (derived). The same sum gives the known 9s and 8s 3d of the other islands. The shilling alone would make a pound sterling 2.31 of currency, because the Order overrated the silver dollar. On p. 76 Chalmers has 10s 6d for the uncut dollar. When the dollar rose from 9s isn't known, so 1800–24 stays an estimate.

### Searched without a rate

- **The Leeward Islands 1776–98 and Dominica 1800–24:** Pitman (1917), Martin (1834 and 1839), Bayley (1830), Sturge and Harvey (1838), Thome and Kimball (1838), M'Kinnen (1804), Young (1807), _The Merchant's Assistant_ (1834) and Kelly (1835). Kelly's Leeward exchange, "generally about 200 per cent", has no date, and he puts Dominica's dollar at 9s with the rest.
- **The Bahamas 1729–44:** the Calendar's volumes for 1728–31 and 1735–36, in the pages its index gives for the islands. The original accounts (C.O. 23) would show whether the pounds of 1728 were marked sterling.

### Checks

An independent audit read the sources. It found that 1781 had been estimated between a price in paper and one in coin, about 30 times too cheap; 1781 is now empty. It traced the 1731 figure to Nelson's letter, and the 12s to 15s of 1736–38 to London. It also showed that the reasons first given for a price of 6s in 1711–13 weren't in the testimony. All were corrected, along with the notes on the Bahamas, Dominica, 1720, 1776 and 1780.

## 32. Costa Rica's cacao peso (2026-12-28)

A search for Mexico's cacao between 1701 and 1802 found no rate, but it turned up a currency the app lacked. Costa Rica had so little silver in the 18th century that it kept accounts, and paid, in pesos of 8 reales of cacao. It is added as `X-CRM`, "Costa Rican cacao peso".

- **Was it money?** Contracts counted in it from the 1660s. On 8 July 1709 the governor ordered sellers of food to accept it, since "mas fasil les es allar el rreal de cacao, que de plata" ([Chacón Hidalgo 2008](https://revistas.ucr.ac.cr/index.php/dialogos/article/view/31194), pp. 735–736). In 1735 an endowment of "mil pesos de cacao, que es la moneda corriente en esta provincia" was made (_Protocolos_, vol. 3, p. 185).
- **Beans:** 80 or 100 to the real of cacao, so a bag (_zurrón_ or _tercio_) of 20,000 at 100 was 25 pesos. The bag is entered as a multiple.

**The rate** comes from the Archivos Nacionales' printed index of Cartago's notaries (five volumes, 1909 on, public domain). Some contracts state an amount in cacao and in silver. Each was read on the page image, and its year taken from the heading of its section (some headings were read only in the scanned text). All 35 are in [costa-rica-cacao-1699-1817.csv](data/costa-rica-cacao-1699-1817.csv).

| Year | Pesos of cacao to one of silver | Tier | Volume, page |
| --- | --- | --- | --- |
| 1699 | 1 | D | [1, 444](https://archive.org/details/indicedelosproto01cost/page/n447) |
| 1709 | 1 | D | [2, 164](https://archive.org/details/indicedelosproto02cost/page/n167) |
| 1715 | 1.19 | D | [2, 286](https://archive.org/details/indicedelosproto02cost/page/n289) |
| 1721 | 1.52 | C | [2, 451](https://archive.org/details/indicedelosproto02cost/page/n454) |
| 1722 | 1.62 (1.4 to 1.88) | D | [2, 486](https://archive.org/details/indicedelosproto02cost/page/n489); [2, 498](https://archive.org/details/indicedelosproto02cost/page/n501) |
| 1723 | 2.08 | C | [2, 520](https://archive.org/details/indicedelosproto02cost/page/n523) |
| 1725 | 2 | C | [2, 549](https://archive.org/details/indicedelosproto02cost/page/n552) |
| 1726 | 2 | C | [3, 5](https://archive.org/details/indicedelosproto03cost/page/n8) |
| 1732 | 1.67 (from 1.51) | C | [3, 113](https://archive.org/details/indicedelosproto03cost/page/n116); [3, 114](https://archive.org/details/indicedelosproto03cost/page/n117) |
| 1735 | 1.25 | D | [3, 195](https://archive.org/details/indicedelosproto03cost/page/n198) |
| 1750 | 1.67 | C | [4, 20](https://archive.org/details/indicedelosproto04arch/page/n27) |
| 1755 | 1.5 | C | [4, 53](https://archive.org/details/indicedelosproto04arch/page/n60) |
| 1758 | 2 | C | [4, 72](https://archive.org/details/indicedelosproto04arch/page/n79) |
| 1764 | 2, the treasury’s, as the high end of 1765 | – | [4, 66](https://archive.org/details/indicedelosproto04arch/page/n73) |
| 1765 | 1.56 (to 2) | C | [4, 124](https://archive.org/details/indicedelosproto04arch/page/n131) |
| 1766 | 1.5 | C | [4, 134](https://archive.org/details/indicedelosproto04arch/page/n141) |
| 1768 | 1.5 (to 2) | C | [4, 157](https://archive.org/details/indicedelosproto04arch/page/n164) |
| 1770 | 1.5 | C | [4, 187](https://archive.org/details/indicedelosproto04arch/page/n194) |
| 1775 | 1.5 | C | [4, 231](https://archive.org/details/indicedelosproto04arch/page/n238) |
| 1776 | 1.67 | C | [4, 260](https://archive.org/details/indicedelosproto04arch/page/n267) |
| 1780 | 1.5 | C | [4, 347](https://archive.org/details/indicedelosproto04arch/page/n354) |
| 1781 | 1.56 | C | [4, 331](https://archive.org/details/indicedelosproto04arch/page/n338) |
| 1782 | 1.5 | C | [4, 383](https://archive.org/details/indicedelosproto04arch/page/n390); [4, 407](https://archive.org/details/indicedelosproto04arch/page/n414) |
| 1784 | 1.5 (to 2) | C | [4, 444](https://archive.org/details/indicedelosproto04arch/page/n451) |
| 1788 | 1.5 | C | [5, 52](https://archive.org/details/indicedelosproto05cost/page/n55) |
| 1797 | 1.5 | C | [5, 190](https://archive.org/details/indicedelosproto05cost/page/n193) |
| 1808 | 1.5 | C | [5, 335](https://archive.org/details/indicedelosproto05cost/page/n338) |
| 1811 | 1.5 | C | [5, 415](https://archive.org/details/indicedelosproto05cost/page/n418) |
| 1812 | 1.5 | C | [5, 435](https://archive.org/details/indicedelosproto05cost/page/n438) |
| 1817 | 1.5 | C | [5, 493](https://archive.org/details/indicedelosproto05cost/page/n496) |

**Choices**

- **Silver** is taken as the Spanish dollar of 8 reales. The contracts say only "plata". Worn or cut coin would have been worth less (inference).
- **Years:** from 1699, the first contract with a total in both, to 1817, the last in the volumes read. The index may go on. Fernández López ([2020](https://doi.org/10.6084/m9.figshare.12152616.v1)) counts contracts in cacao to the 1820s, fewer after 1780, but gives no silver price. The years between contracts are estimates (E), at most 15 apart.
- **Two rates ran side by side.** Private contracts settled at about 1.5 from 1755. The treasury counted two for one in 1764 and 1783, and so did a debt of 1758 and an endowment of 1768. The contracts' rate is shown, with 2 as the high end where both are found.
- **D:** 1699, 1709 and 1735 are single contracts, early or low. 1715 rests on the bag being 25 pesos of cacao. 1722 is the geometric middle of an estate's valuation and the price of a house.
- **1808–17** are old endowments being paid off, when cacao was no longer much used: the rate for settling debts, not a market's.
- **Not used:** meat at Cartago in 1790, eight pounds for a silver real and six for one of cacao, makes 1.33, a regulated price (Chacón, p. 739). Two endowments in volume 4, p. 360, at 1.24 and 1.25, don't say when they were converted. A debt of 1691 at 16 pesos the bag (volume 1, p. 355) doesn't say that the 16 are silver. In 1744 a silver debt was changed to as many pesos of cacao, as a favour (volume 3, p. 376).
- **Some contracts price enslaved people:** 1721, 1725, 1735, 1750, 1780 and 1784. The notes say so and give no names ([sensitivities.md](../../../sensitivities.md)). Reviewed 2026-12-28: a note on the page says that the contracts are records of slavery, and the note of 1725 no longer dates the sale, which was in May 1724.

**Mexico's cacao, 1701–1802, stays an estimate.** Read without a dated rate: Villaseñor (1746), Alzate (1768), Pagès (1767), Chappe (1769), Clavigero (1787), Cockburn (1735), and volumes 2, 4 and 5 of Fonseca and Urrutia, whose cacao is valued by weight for the sales tax. Thiéry de Menonville (1777) found the beans used as money at Campeche, eight for an egg. Richard and Giráldez (2017, _Entremons_ 9) could not be opened.

**Checks.** An independent audit read the pages. It found that a loan first dated 1764 is of 1765, where the scanned text garbles the heading, and that thirteen more dated entries were in the volumes, some of them inside stretches first shown as estimates. Those used were read again on the page images. The volumes weren't read page by page, so there may be more. The original deeds, in Costa Rica's Archivo Nacional, weren't seen.

## 33. Cacao in the eighteenth century, and Honduras's silver (2026-12-28)

The user asked for more cacao prices and for the Honduran peso's empty years, 1863–69.

### The Mesoamerican cacao bean (`X-MXC`)

1701–1802 rested on nothing between Gemelli Careri (1697) and Humboldt (1803–04). It now has three sets of points. The readings are in [cacao-1718-77.csv](data/cacao-1718-77.csv).

**1763–68: 160 to the real, C.** Covarrubias ([2000](https://historicas.unam.mx/publicaciones/publicadigital/libros/moneda/372.html), pp. 39 and 46) reports two counts from one file in Mexico's national archive. About 1763, 80 beans made a half real: this is from Agustín de Coronas's petition, put to the king in 1766. The merchants of the Consulado, replying in 1768, said a tlaco was often changed for 20 beans, and eight tlacos made a real. Both give 160 (derived). The file itself wasn't seen. The count moved with the price: a witness has a tlaco go from 20 beans to 25 or 30, so the range runs to 240.

**1777: 128 to the real, C.** Juan de Viera, writing in [1777](https://www.elem.mx/obra/datos/215462), has "la cuarta parte del medio real que se compone de 16 cacaos", as Miño quotes him ([2013](https://repositorio.colmex.mx/downloads/70795b36h?locale=es), p. 162). Viera's own page (32 in the edition of 1992) wasn't seen.

**1718–35: from the price of cacao by the pound, D.** Quiroz ([2014](https://doi.org/10.18234/secuencia.v0i88.1214), Cuadro 5, p. 53) gives yearly average retail prices in Mexico City by kind.

| Year | Kind | Reales a pound | Beans to the real (derived) | Tier |
| --- | --- | --- | --- | --- |
| 1718 | Guatemala | 3 1/2 | 91 | D |
| 1721 | Guatemala | 3 3/5 | 89 | D |
| 1722 | Guatemala | 3 2/5 | 94 | D |
| 1723 | Guatemala | 2 2/3 | 120 | D |
| 1724 | Guatemala | 2 2/9 | 144 | D |
| 1726 | Guatemala | 3 | 107 | D |
| 1727 | Guatemala | 2 8/9 | 111 | D |
| 1728 | Guatemala | 3 1/4 | 98 | D |
| 1729 | Guatemala | 3 3/4 | 85 | D |
| 1730 | Guatemala | 3 1/2 | 91 | D |
| 1735 | Tabasco | 3 1/2 | 91 | D |

- **Why Guatemala's cacao:** it is the kind counted by the carga of 24,000 beans. Caracas, Maracaibo and Guayaquil cacao was sold by weight, and its beans may differ. Tabasco's is used in 1735, when Guatemala's has no price; in 1722 the two were within 1%.
- **Beans to the pound:** 320, from the market's own rule. A witness of the eighteenth century says of Mexico City's market: "si vale la libra de cacao dos reales de plata, regulan cuántos granos corresponden a cada medio real, y cabiéndole a ochenta granos, es cada Tlaco, o dos cuartos, veinte" (Miño, p. 161, from Romano). Two reales are four half reales of 80 beans (derived). The range goes to 480, from a carga of 24,000 beans at about 50 pounds ([Yáñez Rosales, 2022](https://nahuatl.historicas.unam.mx/index.php/ecn/article/view/77997), n. 3).
- **A first draft had 400,** from a complaint that a counted carga and one of 60 pounds differed by five or six pounds ([Valle, 2026](https://doi.org/10.18232/20073496.1635), p. 3, n. 1). The audit showed that 60 is only the middle of the two readings, and found Miño's rule.
- **What it is not:** nobody is recorded giving these numbers of beans in change in these years. But the same witness shows that traders set the count by the price of a pound, so the method is theirs. Which kind of cacao passed as money isn't known: Miño (p. 162) could not settle it, and says only that it wasn't Guayaquil's.

The other years are estimates (E).

**Looked at without use:** Cortés y Larraz's visit of Guatemala (1768–70) has cacao beans as gambling stakes, no rate. The CIESAS article on Yucatán's money and the papers on tlacos of 1790 give none. Miño's Annex 2 has prices for 1745–58, but only for Guayaquil, Maracaibo and Caracas cacao. Cano Borrego's 200 to the real for Guatemala is undated. **Leads:** a decree of 1591 setting 150 to the real (Zavala, 1987, cited in a Dialnet paper that could not be opened); and Nicaragua, where a Salvadoran study ([UES](https://aequus.jurisprudencia.ues.edu.sv/files/coleccion_rrii/6.pdf), p. 86) says ten beans passed for a real in Walker's war, and that a decree of 1869 banned cacao as money.

### The Honduran peso (`X-HNP`), 1866–69

- **The law:** a decree of 22 October 1866, printed by Zepeda Ordóñez ([2024](https://www.latribuna.hn/2024/11/23/monedas-que-circularon-en-honduras-durante-la-decada-de-1860/)), says that none of the coins in use was known as national. It made Guatemala's peso legal tender at its face value and the English shilling at 25 centavos, and took old cut silver at eight pesos the marc.
- **What visitors found:** Swett ([1868](https://archive.org/details/atriptobritishh01swetgoog), pp. 116–117, 120), on the north coast in the winter of 1867–68: mostly "Macaco or cut money", American silver at its full value, and the shilling as good as an American quarter. Watkins ([1867](https://archive.org/details/reportonrepublic00watk), p. 35), who reached Comayagua: "The currency of Honduras is gold, silver, and copper", most of the silver in cut coin.
- **The value:** the Guatemalan peso's 22.86 g of silver, as `X-GTP` has it. Four shillings held 20.92 g and an American dollar in quarters 22.4 g (derived). The low end is cut silver, a fifth lighter in Dunlop's time (1844–46, p. 323). C for 1866–68; D for 1869, carried on.
- **Limits:** the decree is of 22 October, and all of 1866 takes its value. It is the value of the silver money only: copper was still made and used, and no rate for it was found. Around 1870 the departments differed, one taking only round silver, another cut, another silver and copper (Lazo, 1888, p. 73).

**1863–65 stayed empty** (filled with an estimate later the same day, §34). The copper pesos of 1862 lost value and went out of use (Lazo, 1888, p. 73), and by 1866 the money was silver, worth about 64 times as much. No source found says when the change came or what the copper passed for on the way. An estimate could be wrong by that whole factor, more than an order of magnitude. Searched: the US _Commercial Relations_ for 1862–67 (Omoa's consul reports only for 1862, when copper money was itself an export), Squier (1870), and Honduran histories. A table of foreign coins of 1860 and Castillo Flores (1974) weren't found.

**Audit:** an independent audit confirmed the prices, quotations and arithmetic. It corrected the beans to the pound (400 to 320), supplied the count of 1777 and the range of 1763–68, and asked for sources for three statements about Honduras. Two are now cited, and one, the date the nickel became law, is gone.

## 34. Cacao's price at Veracruz, and an estimate for Honduras's 1863–65 (2026-12-28)

The user asked to keep trying for the Honduran peso's 1863–65 and for more cacao prices.

### The Mesoamerican cacao bean: 40 years of 1701–1818, D and E

Ruiz Abreu prints a table of the price of Tabasco's cacao at the port of Veracruz, in his [thesis](https://tesiunamdocumentos.dgb.unam.mx/pmig2016/0192003/0192003.pdf) (UNAM, 1993, Cuadro 2, p. 20) and again in the [_Historia general de Tabasco_](https://cultura.tabasco.gob.mx/wp/wp-content/uploads/2022/02/historia-general-de-tabasco-TOMO-II-cabrera-PRIMERA-PARTE.pdf) (1994, II, p. 13). Both were read on the page images, and they agree. He took the prices mostly from documents in Mexico's national archive. All the readings are in [cacao-veracruz-1701-1818.csv](data/cacao-veracruz-1701-1818.csv); 39 years are used.

| Years | Unit | Pesos | Beans to the real (derived) | Tier |
| --- | --- | --- | --- | --- |
| 1701 | carga | 30 | 100 | D |
| 1745–47 | carga | 17–20 | 150–176 | D |
| 1748–61 (7 years) | carga | 9–13 | 240–333 | E |
| 1784–1801 (17 years) | fanega | 26–40 | 139–214 | D |
| 1805–09 | fanega | 55–74 | 75–101 | D |
| 1810–18 (6 years) | fanega | 32–60 | 93–174 | D; 1812 E |

- **By the carga:** 24,000 beans, a count, so beans to the real are 24,000 over the price in reales.
- **By the fanega:** about 44,400 beans, from his own weights (p. 10): 27 kg to the carga and 50 kg to the fanega (derived). Other fanegas are recorded, from 64 to 110 pounds (Miño, pp. 118 and 152), so this is the weaker half. The range allows 320 beans to the pound (§33) and 480.
- **The top of the range** is Mexico City's price. For Tabasco's cacao Miño's Annex 2 (p. 187) has 4 reales a pound in 1793 (an inventory price, p. 154), 6½–7 in 1806, 7 in 1807 and 12 in 1812. Other years take the one direct comparison found, for Caracas cacao in 1779: bought at Veracruz at 46 pesos a fanega and retailed at up to 5 reales a pound (p. 152), about 1.5 times (derived).
- **Why 1748–61 are E:** Maracaibo's and Caracas's cacao cost 3¼ to 4⅜ reales a pound in Mexico City in 1754–58, two to three times the port's price of Tabasco's. **1812 is E:** Mexico City paid about five times the port's price, in the middle of the war of independence.
- **Against the counts:** 1803's price makes 150 to the real, where Humboldt counted 144; 1804's makes 113. 1784's makes 139, near Viera's 128 of 1777. The prices of 1757–61 make 273–333, far from the count of 160 about 1763. A count stays wherever there is one, and the notes of 1745, 1761 and 1805 say that the kind of evidence changes there.
- **1741, E:** for the sales tax on cacao entering Mexico City, Tabasco's was put at "7 y 8p. @" (Miño, p. 127), so about 170 beans to the real (derived). That this is the cacao's value per arroba, not the tax, is an inference.
- **Limits:** these are prices of cacao as goods. Nobody is recorded giving these numbers of beans in change.
- **Not used:** 1765–67, priced by a "tercio" whose size he doesn't give; 1803–04, where Humboldt's count stands; and the table's years before 1701, which already have counts or ranges. Miño (p. 162) also has 80 to 100 beans to the half real for the eighteenth century, undated.

### The Honduran peso, 1863–65, E

No dated rate was found, again. The years now carry an estimate, under the rule of 2026-12-28 that a year stays empty only until there is something better ([sourcing guide](../../sourcing-guide.md#when-to-leave-a-year-empty)).

- **The value:** about 213 copper pesos for one in silver, the geometric middle (derived) of two bounds. The upper is the copper peso's last known rate, 64 for one. The lower is the metal in the coin, about 709 for one.
- **The metal:** a coin of 27.8 g ([Rodríguez](https://revistabucentauro.com/numismatica/monedas-antiguas-de-honduras-los-pesos-de-1862/)), taken as the 8 pesos though the article doesn't say which, at 17½ cents a pound, New York's lowest price of 1861 ([_Copper Manual_](https://archive.org/details/coppermanualcop03cogoog/page/n152), 1899, p. 144). 1861 is the last year before American prices were in depreciated paper.
- **Why between them:** Lazo (p. 73) says the coin lost value and went out of use. He adds that when it came back as small change, from 1870, it was at a value so low that nobody could bring in more without loss. Both point below 64 for one.
- **What it doesn't show:** silver passed too, and a peso in silver was worth 64 times as much or more. The rate from 1866 is the silver one, so the jump that year is a change of coin. The note says so.
- **Why not go between 1862 and 1866:** they are different coins, so the years between would be a value nobody used.
- **Searched this time:** the full text of Zepeda Ordóñez (2024); Rodríguez; the Coin Collector's Journal (1888); a [study of the provisional coins](https://archive.org/details/lorenzohonduras8reales) (2026), whose rates are Wells's of the 1850s; a thesis on Honduran money; archive.org's full text for the coquimba and the _moneda provisional_; and Google Books. Stickney's _Monetary History of Central America_ (2017) and Castillo Flores (1974) weren't found online, and are the best leads.

**Audit:** an independent audit confirmed all 39 readings on both printings, the silver and the arithmetic. It corrected the beans to the fanega (35,200 to 44,400), lowered 1748–61 and 1812 to E, found the comparison of 1779 and the valuation of 1741, asked for the notes on changes of evidence, and took Honduras's estimate off the copper's last rate, which was its upper bound.

## 35. Goods that were money in the Americas, and day wages in Mexico (2026-12-29)

The user asked for the five goods found, for Spanish American wages, for more work on the weaker candidates, and whether prices of enslaved people or indentured servants would help to close the gaps before silver prices. Every figure is in [american-goods.csv](data/american-goods.csv), and the cloth auctions are in [mantas-1587-95.csv](data/mantas-1587-95.csv).

### Goods added

| Good | Code | Years valued | Quoted in | Tier |
| --- | --- | --- | --- | --- |
| Aztec cotton cloak (_quachtli_) | `X-MXQ` | 1486–1529, 1554 | cacao beans | D, E |
| Mesoamerican copper axe-money | `X-MXH` | 1548 | Spanish dollars | D |
| Coca at Potosí, the basket | `X-BOC` | 1587–1649 | Spanish dollars | C, D |
| Paraguay's _peso hueco_ | `X-PYH` | 1618–39, 1789–99 | Spanish dollars | C, D |
| Chiloé's alerce board | `X-CLT` | 1740–90, 1842 | Spanish dollars, Chilean pesos | C, D |
| Muisca cotton cloth | `X-COT` | 1555–1603 | fine gold | C, D, E |
| Barbados sugar, 100 lb | `X-BBS` | 1652–1700 | Barbados pounds | C, D |
| Leeward Islands sugar, 100 lb | `X-AGS` | 1670–1700, 1717, 1746 | Spanish dollars, local pounds | D |
| California clam-shell bead | `X-USB` | 1871–77 | US dollars | E |

- **Cloaks:** the inquiry of 1554 was into tribute once paid to Moctezuma, so its 240 beans may be a value from before the conquest (an inference). It is E, and nothing is joined to it. Its edition (Scholes and Adams, 1957) would settle this.
- **Coca:** ten dated prices. An earlier message said 14: the other four in the table are llamas and wine.
- **Peso hueco:** the two reales come from court papers of about 1789–99, so nothing is given for 1640–1788. (To 2026-12-31 it was 1622–1788: Ruiz de Montoya, 1639, f. 2, has three to the silver peso, as in 1621, and the years between are joined.) A bishop's 200 pesos of 1761 for cloth not worth 30 in silver was a debt charged to yerba workers, not a rate.
- **Cloths:** valued by the gold in the peso, about 4.6 g at the carats stated. For 1555 no carats are given, so E.
- **Sugar:** two units, as the same 12s. 6d. was different silver: a piece of eight passed at 5s. in Barbados and 6s. in the Leewards. These are legal ratings. An act dated 1688 on Chalmers's page isn't used, as its order there suggests 1668.
- **Beads:** worth from about 1 to 25 cents with size and place. A pony bought for $15 in gold sold for $40 in shell money, so a "dollar" of beads may not be a gold one.

### Cacao, 1528, 1536 and 1540, D

[Borah and Cook](https://archive.org/details/pricetrendsofsom0000bora) (1958, p. 77) have wholesale prices of 6, 6.6 and 6 pesos of 8 reales a load of 24,000 beans: 500, 455 and 500 beans to the real (derived). Cacao now has a silver value 12 years earlier. The counts of small change begin in 1544, at about 190, and the notes say why the value jumps.

### Day wages, used by "In days of work"

- **In cacao:** 20 beans a day, "the traditional rate … prevailing in the first years of Spanish domination" (Borah and Cook, p. 45), carried back to 1486 at E; 40 in 1543; 25 and food in 1575–81 (Spanoghe). So cacao and cloaks of the late Aztec period convert to today's money by work, with no silver price needed.
- **In Spanish dollars:** Mexico City's pay, 1530–1815, from [Spanoghe](https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/398/404/404) (1530–1633) and [Arroyo Abad and others](https://gpih.ucdavis.edu/files/ArroyoAbad_et_al.pdf) (1634–1815), D; 1530–49 E. Until 1633 it is pay the government set for forced labour, and the notes say so.
- **At Potosí:** 3½ reales from 1574 and 4 from 1595, for its coca only.
- **In the code:** a wage can now name the currencies it serves (`SeriesAnchor.ownFor`), so a good and its own silver price give the same days of work. Other money keeps England's wage, Mauritius's livres and the Leewards' sugar included.
- **Not used:** the wages of Lima, Bogotá, northern Chile and Buenos Aires. Each would need a money of its own place to serve.

### Prices of people: not used, and no help

They don't close the gap. No price of a person was found that ties a good to silver before the conquest, because nothing was priced in silver then.

- **Before the conquest:** Rojas (1987, p. 83) has enslaved people at 30 to 40 cloaks in the capital and 8 to 20 in Morelos. That is a price in the same goods, not a link out of them.
- **Afterwards:** where a record has both sides, the good's own rate is known more directly (Barbados 1652 and 1663–64), or the record uses the official rate (Costa Rica's cacao).
- **The nearest case:** in 1674 the Royal African Company offered to take 2,400 lb of sugar as £17 (Higham, 1921, p. 192), 14s. 2d. a hundred pounds (derived). It agrees with the ratings of 12s. 6d. and 15s. and adds no year.
- **Indentured servants:** a Nevis act of 1701 gave 400 lb of sugar or 50 shillings at the end of service, 12s. 6d. a hundred pounds again: the legal rate, restated.
- **As a measure of value** across time a person's price would also mislead: it moved with age, sex, health, law and the trade itself. `X-CRM`, reviewed on 2026-12-28, is unchanged.

### Looked for and not added

- **Buckskins:** "5 Bucks" for a cask of whiskey in 1748 ([Weiser](https://www.gutenberg.org/ebooks/73714)), but the one money value found for a buck, 5 shillings, is of 1712 (Hanna, 1911, II, p. 315). No dated source was found for "a buck is a dollar". Lead: James Kenny's ledger, Fort Pitt.
- **Dentalium in northern California:** Kroeber's values ($50 for the best string) are "early" and undated.
- **Chumash and Gabrielino beads in reales:** undated; Kroeber says to take them with caution (p. 566).
- **Sugar in Jamaica and the French islands:** Jamaica had coin (Chalmers, p. 97), and no French rating was found.
- **Axe-money in Ecuador and Peru:** no rate found. A museum's 8,000 beans an axe disagrees with López Tenorio and couldn't be opened.

**Audit and review:** an independent audit confirmed the coca, cloth, board and sugar figures. It found that goods and their silver price gave different days of work, and corrected the peso hueco's span, the Barbados and Leeward ranges, a wrong link and several notes. Borah and Cook was read as page previews and couldn't be rechecked. A sensitivity review led to the notes on slavery, tribute and forced labour.

## 36. Corn, skins, shells, pearls, sugar and cloth as money (2026-12-29)

The user asked to keep looking for what §35 left missing. Bucks and northern California's dentalium now have a dated value, and five more goods turned up on the way. Every corn rate is in [corn-massachusetts-1633-85.csv](data/corn-massachusetts-1633-85.csv); the rest are in [american-goods.csv](data/american-goods.csv).

| Good | Code | Years valued | Quoted in | Tier |
| --- | --- | --- | --- | --- |
| Massachusetts Indian corn, the bushel | `X-MAI` | 1633–85 | sterling, Spanish dollars, Massachusetts pounds | C, D |
| Ohio country buckskin | `X-USK` | 1779–88 | Spanish dollars | C, D |
| Upper Louisiana deerskin, the pound | `X-USL` | 1776, 1799–1805 | Spanish dollars | C, D |
| Klamath River dentalium string | `X-USY` | 1850–51 | US dollars | E |
| Caracas pearl (_rostrillo_) | `X-VER` | 1595 | Spanish dollars | D |
| Brazilian white sugar, the arroba | `X-BRA` | 1614, 1625, 1641–42, 1697–98 | Spanish dollars, Portuguese réis | D |
| Maranhão cotton cloth, the vara | `X-BRP` | 1653, 1688, 1724–41 | Spanish dollars, Portuguese réis | D |

### Decisions

- **Corn:** the General Court's own [records](https://archive.org/details/cu31924026109789) (Shurtleff's edition) set what a bushel paid of the colony's taxes. From 1673 the orders often let off part of the tax to those who paid in coin, which gives corn's value in coin: a quarter off in 1673–76, a third in 1677 and 1683, a half by the order of May 1679. The orders found for 1680–82 give no reduction, so a third is assumed there, at D.
- **Before 1673** the official rate is used, though coin was worth more. Winthrop said in 1634 that corn taken at 6s. would bring him no more than 4; a man paid at 4s. in 1641 "could get but 3"; corn paid out at 3s. about 1654 sold at 2s. 6d. and about 2s. The ranges cover these. Part of the fall at 1673 is only the point where the reductions begin.
- **Corn's money:** sterling to 1641; the piece of eight at 5s. (order of 1642) to 1651; the colony's own money from 1652.
- **Bucks:** Zeisberger's "a large buckskin is valued at a Spanish dollar" (1779–80) is the dated source §35 lacked. The $2 of 1788 is a ransom on credit, so D, with $1 as the end of the range.
- **Deerskins:** 40 cents a pound was the price at New Orleans. The 1776 sum in dollars is Billon's of 1886, so it is not joined to 1799. The St. Louis court's three pounds to the dollar of 1805 was legal tender in winter only.
- **Dentalium:** Powers's $40–50 "when the Americans first arrived" is put at 1850 (an inference), hence E.
- **Pearls:** 11 to the real is what the town's attorney asked for in 1595. A slide deck on Venezuelan coins has 11 grains for two reales from 1590, with no source; it is not used.
- **Sugar:** legal ratings, above the price in coin. 320 réis to the dollar is stated for 1641–43 and is assumed for 1614 and 1625.
- **Cloth:** 200 réis a vara by law, still true in coin in 1724, but 120 about 1730 and 80–100 by 1740. In Piauí in 1741 it was 50–60 in gold.

### Looked for and not added

- **Axe-money in Ecuador and Peru:** no colonial rate in silver or in other goods was found. The newest study (Montalvo-Puente and others, 2026) couldn't be opened.
- **Chumash beads and Quito's _chaquira_:** no dated rate.
- **Cod in New England:** Massachusetts took dry cod for taxes at £1 10s. a quintal in 1737 (Felt); one dated rate, not yet added.
- **Carolina and Creek deerskins:** the main study (Braund, _Deerskins and Duffels_) isn't open. James Kenny's Fort Pitt journal (_Pennsylvania Magazine of History and Biography_ 37, 1913) wasn't read.
- **Pará's cacao, clove and sarsaparilla:** official values in réis of about 1740 are in Lima 2006 (p. 42): a lead.
- **Corn in 1638, 1639, 1643, 1644, 1659 and 1661:** no rate found, but the scans' text is poor. In 1672 no tax was raised.

**Audit and review:** an independent audit moved a corn rate from 1646 to 1647, corrected two page numbers, showed that the reductions of 1673 and 1678–82 were wrong or unsupported, and supplied 1635, 1641, 1645–46, 1666, 1671, 1677 and 1679, the St. Louis rate of 1805 and the cloth's of 1724 and 1740. The points that changed a value were checked again on the page images or in the text. A sensitivity review led to the notes on enslaved and forced labour, the peoples' names, and a different quotation for the buck: the first came from an account of a captive's death.

## 37. Better buckskin rates, the Creek chalk, Franklin's money and Pará's cacao (2026-12-29)

The user asked for the newest study of axe-money, for better buckskin data, and for the search for the missing goods to go on. The readings are in [american-goods.csv](data/american-goods.csv).

| Good | Code | Years valued | Rate | Tier |
| --- | --- | --- | --- | --- |
| Ohio country buckskin | `X-USK` | 1761–63, 1779–80, 1788, 1806 | a dollar a buck | C, D |
| Creek chalk (Muscogee) | `X-USH` | 1791, 1796–97 | 2, then 4 to the dollar | C |
| State of Franklin pound | `X-USF` | 1785 | 6s. to the dollar | C |
| Pará cacao, the arroba | `X-BRK` | 1723–24, 1730, 1733, 1744 | about 1,550 to 4,800 réis | D, E |

### Axe-money

- **The newest study** is Montalvo-Puente, Lago, Cardarelli, Constantine-Castro and Pérez-Molina (2026), "Counting rather than weighing", _Journal of Archaeological Science: Reports_ 69 ([record](https://cris.unibo.it/handle/11585/1030593), CC BY). From 3,588 pieces of 500–1532 it finds no standard weight but two sizes, and reads them as money that was counted. Only the abstract was read at first; the whole study was read later that day and gives no rate (section 38). The publisher's page tests for robots, and the university's copy refuses scripts.
- **Chincha, Peru:** the colonial _Aviso_, printed in [Rostworowski 1970](https://revistas.ucm.es/index.php/REAA/article/download/REAA7070110135A/25537) (p. 171), says that Chincha's people "compraban y vendian con cobre" and had fixed what each _marco_ of copper was worth. It does not say how much. It adds that they valued gold at "más de diez veces el peso de plata". That is a floor for gold against silver, not a rate for copper, so nothing was added.

### Decisions

- **Buckskin, 1761–63:** the Philadelphia merchants' account in the [Johnson Papers](https://archive.org/details/papersofsirwilli05johnuoft), vol. 5, pp. 347–352, enters bucks at 7s. 6d. That the money is Pennsylvania's is an inference from where it was drawn up. At 7s. 6d. to the dollar, a buck was a dollar.
- **1788 changed from two dollars to one.** Biggs has both. The rates of 1779 and 1806 support one, so two is now the end of the range.
- **1806** comes from an Ohio Historical Society booklet that names no source, so D. The records of the Fort Wayne trading house would settle it.
- **The years between** are joined at a dollar, tier E (`reach` 18).
- **Chalk:** Swan's report on 1791 has it twice at two to the dollar. Hawkins's papers have it at four in claims of 1796 and in debts sworn to in December 1797, and at three in one clerk's account.
- **Franklin:** Haywood gives the law's rate for the dollar, and Ramsey the goods that paid taxes.
- **Pará's cacao:** the set rate was in local réis, which bought less than coin. Values in coin are used where they could be worked out; 1733 is the set rate.

### Looked for and not added

- **Chumash beads:** the missionaries' answers of 1811 (Kroeber 1908, for San Miguel) speak of "a real of beads" but do not count them.
- **Quito's _chaquira_:** the _Relaciones geográficas_ (1881–97 edition, 4 vols) have it as jewellery and as merchants' tribute, with no rate.
- **New England cod:** still one legal rate, £1 10s. a quintal in 1737. Weeden's other figures are market prices.
- **Pará's clove and sarsaparilla:** set rates only (5,000–5,400 réis an arroba), with no value in coin.
- **Leads:** 49 buckskins at 5s. in Philadelphia in October 1712 (Hanna, vol. 2); peltry prices in livres at Fort Chartres in December 1766 (_The New Régime_, p. 361); the Pittsburgh Waste Book of 1759–60; Braund on the Creek trade.

**Audit and review:** an independent audit found the chalk rate of December 1797 and the cacao price of 1744, showed that the cacao value of 1730 rested on a proposed wage, and corrected a sentence on Franklin's salaries, the money of 1761–63, the source of 1788 and Pará's end date. Its new readings were checked in the texts. A sensitivity review led to the name "Creek chalk (Muscogee)", the notes on Cherokee land and on Indigenous labour in Pará, and clearer wording on the robbery and the ransom.

## 38. Carolina's trade deerskins, Chumash beads, bucks from 1759, and the map's colours (2026-12-29)

The user saved the full axe-money study, asked for the work to go on, and then said that axe-money's colour was too near cacao's. The readings are in [deerskins-carolina-1716-65.csv](data/deerskins-carolina-1716-65.csv) and [american-goods.csv](data/american-goods.csv).

| Good                                     | Code    | Years valued                          | Rate                                                                            | Tier |
| ---------------------------------------- | ------- | ------------------------------------- | ------------------------------------------------------------------------------- | ---- |
| South Carolina trade deerskin, the pound | `X-USS` | 1716–18, 1741–45, 1748, 1757, 1762–65 | 5s. of the colony's money in 1716, about £1 by 1718, 14s. to 17s. 3d. from 1741 | C, D |
| Chumash shell beads, the hand-width      | `X-USM` | 1823                                  | 20 to the Spanish dollar                                                        | E    |
| Ohio country buckskin                    | `X-USK` | 1759–60 (new)                         | a dollar a buck                                                                 | D    |

### Axe-money: the study in full

It gives no rate for Ecuador or Peru. The 3,588 pieces fall into two sizes, with middle heights of 4.9 and 7.8 cm, and follow no standard of weight. The authors read them as money that was counted, and say that it was hard for them to serve "as a standard of value" (p. 12). One lead was not read: the Anonymous of Quito on what working axes were worth (Salomon 2011, pp. 176–178). Dalton's thesis on Chincha (Deep Blue) refuses scripts.

### Decisions

- **Carolina, 1716–18:** the colony's commissioners set 5s. a pound for buying skins. Goods bought from merchants were priced in skins at 2s. 6d., or money "at double the Rate", which is the same 5s. By December 1717 a piece of cloth cost 76 pounds of skins "or the same Sum of current Money". So 1717 has the middle of the year, at D.
- **1741–48:** a list of "the Price of Leather" that the governor found in a book of entries in 1753. It does not say "a pound"; a letter of 1757 does.
- **1762–65:** the public's auctions in Charleston, divided by the weight of each load carried down. Matching a load to the next sale is an inference. The store at Keowee took paper at only 10s. a pound in 1762 and called it a loss, so that is the end of the range.
- **The years between** are joined up to 9 years apart (E). 1719–40 stayed empty until §39.
- **Bucks, 1759–60:** the [Pittsburgh Waste Book](https://digital.library.pitt.edu/islandora/object/pitt%3A31735061278424), the ledger of Pennsylvania's agent, takes fall deerskins at 1s. 6d. a pound. 319 skins on five of its pages averaged 6s. 6d., and a five-pound skin came to the 7s. 6d. of a dollar. The ledger does not say which were bucks, so D.
- **Chumash beads:** Fauvelle (2024, 2025) reports, from Woodward 1934 (p. 119), Daniel Hill's two and a half hand-widths to the real. Hill reached the coast in 1823. The report may be as late as about 1840, and whether he meant the breadth of a hand or a turn round it is not known.
- **No price of a person is used.** The Carolina papers have them, as the trade also bought enslaved Indigenous people; the note says so.

### The map's colours

A currency that follows no other takes the hue of its code. The hues of codes that differ only in the last letter are 1° apart, so cacao, axe-money and cotton cloaks were all one violet, and six kinds of American skins, beads and paper one blue. 42 currencies of the Americas added in R-136 now have a first colour set by hand (`FIRST` in `src/lib/domain/lineage-colours.ts`). Each was chosen by a search for the greatest distance, in both themes, from whatever was in use in the same place, beside it, or there within 30 years. Currencies there before R-136 keep their colours, and so do lines of descent that run into them. The pounds of the thirteen colonies, which are older entries, were still alike; they were recoloured in §39.

### Looked for and not added

- **Quito's _chaquira_:** still no price.
- **Fort Wayne:** Poinsatte has deerskins at $1.25, a "nominal" price with no year. It is the end of the range for 1806.
- **Leads:** Woodward 1934 (_Masterkey_ 8(4), pp. 118–123) for Hill's own words; more pages of the Waste Book; deerskin prices of 1719–40.

**Audit and review:** an independent audit found the prices of 1718, 1741–57 and the auctions of 1762–65, which replaced a store's rate of 10s. for 1762, and corrected the page and date of the beads. Its figures were checked on the page images. A sensitivity review led to the notes on enslaved Indigenous people and on the missions, and to the place lines.

## 39. Yearly deerskin prices from 1732, the areas on the map, and the colonies' colours (2026-12-29)

The user asked for the colonies' pounds to be recoloured and for the missing and order-of-magnitude rates to be taken further, and then reported that Massachusetts's corn covered all the United States on the map, with Alaska and Hawaii.

### Carolina's deerskins (`X-USS`)

_The South-Carolina Gazette_ printed a list of prices in Charles Town, at first nearly every week, with skins by the pound. 1,325 issues of 1732–66 are on archive.org. The OCR of about 430 was searched, and 56 prices, up to three or so a year, were read on the page images. They are in [deerskins-carolina-1716-65.csv](data/deerskins-carolina-1716-65.csv), with the page on archive.org.

- **Years:** every one from 1732 to 1757 but 1738, whose lists leave skins out, and 1748, of which archive.org has no issue. 1748 keeps the governor's entry (§38). C.
- **The year's value** is the mean of the issues read, and the range is their lowest and highest. The prices of 1741–45 that the governor found, which are for Indian country, widen the range.
- **1719–31** are joined between 20s. in 1718 and 14s. 9d. in 1732 (E). No price was found: Crane's _Southern Frontier_ and the Commons House journals of 1724–27 have amounts and duties, but no price by the pound.
- **1764:** the newspaper's 12s. 6d. to 13s. in March is now the low end of the range.
- **A misfiled scan:** the item dated 25 August 1735 is an issue of August 1733. It was not used.

### Other rates

| Currency | Years | Now | Was |
| --- | --- | --- | --- |
| California clam-shell bead (`X-USB`) | 1897 | 120 to the silver dollar among the Pomo ([Hudson 1897](https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1897-08_30_176)), D; 1878–96 joined, E. It is what a neighbour gave for beads, at a profit | ended in 1877 |
| Pará cacao (`X-BRK`) | 1744 | about 1,250 réis an arroba, D | 1,875, E |
| Pará cacao | 1750 | 1,000 réis, from the governor's ten tostões in 1752, D | none |

Pará's price comes from [Matos (2019)](https://pphist.propesp.ufpa.br/ARQUIVOS/teses/2019/Frederik%20-%20Tese%20completa%20-%20Vers%C3%A3o%20final.pdf), pp. 145 and 230. He follows Alden for 960 to 1,200 réis in the later 1750s, "much as in the decade before"; that puts 1744 at the low end of what the cloth gave.

### The map

- **The fault:** 17 goods added in §§35–38 had their own region in `ALSO`, which adds to a currency's country and does not replace it, and two more (`X-PYH`, `X-VER`) had none. Each of the 19 was drawn over the whole of today's country as well: corn over the United States, sugar over Brazil, cloaks over Mexico. They are now in `REGIONS`, which stands in for the country. A test in `map.test.ts` fails if any currency is drawn on a part and on the whole at once.
- **Smaller areas:** the clam-shell beads, the dentalium and the Chumash beads were drawn over all California. Each now has the north, the Klamath River or the Santa Barbara Channel. The State of Franklin has east Tennessee, the _peso hueco_ Corrientes in place of all Argentina, and Caracas's pearls the capital's coast and Margarita. The straight lines are the app's own, so the areas are drawn as approximate.
- **The colonies' pounds** have first colours of their own, chosen as in §38, with the added rule that colonies that share a border differ in hue. A test keeps any two of them apart.

### Looked for and not found

- **Quito's axes and _chaquira_:** the _Relaciones geográficas_ (vols. 1, 3 and 4), with the report on Quito of 1573, say that merchants paid tribute in gold, cloths and beads of white or red bone, and give no value. The leads of §38 stand.
- **Guadeloupe, 1862–82:** six books on the colonial banks (1899–1912) give no rate for the exchange on Paris. The yearly reports of the banks' supervisors are on Gallica, which refuses scripts: a lead.
- **Dentalium (`X-USY`), 1850–51,** stays E. Kroeber's "early ratings" (p. 24) back Powers's $40 to $50 only for strings of the longest, rarest shells, and run down to $2.50, now the end of the range.

**Audit:** an independent audit read 21 of the prices again on the images and found none wrong. It found earlier lists that lowered 1733 from 18s. 1½d. to 16s. 8½d. and 1753 from 12s. 6d. to 12s. 1d., the 11s. of May 1751, and Hudson's page. It also asked for the note that the skins are taken as dressed. Its new readings were checked on the images. It judged C right for the lists and E right for the beads of 1877.

## 40. Fort Wayne's own deerskin prices, and Pará's cacao year by year (2026-12-31)

The user asked for a session of its own on axe-money (its findings are kept apart from this report) and for the other open gaps to be followed up. They then borrowed the Fort Wayne book and opened Alden's article, and both were read in their browser.

### The Ohio country buckskin (`X-USK`), 1806–11

The account book of the United States trading house at Fort Wayne is printed in [Griswold (1927)](https://archive.org/details/fortwaynegateway0000gris). Each figure was read on the page image, except those of pages 550 and 562, which were read in the scan's text. Each count times its price gives the total printed.

| Page | Date | Skins | Cents each |
| --- | --- | --- | --- |
| 595 | 8 Feb 1806 | the prices "given … by the Traders at Fort Wayne", which "governs the Factor": bucks "always" | 100 |
| 595 | the same | does | 67 to 75 |
| 466 | 1 July 1806 | 40 bucks | 100 (7s. 6d.) |
| 466 | the same | 440 does | 62½ |
| 499 | 6 July 1807 | 50, bucks and does | 44 |
| 533 | 30 June 1808 | 145, bucks and does | 50 |
| 550, 562 | 31 March 1809 | 617, bucks and does | 47 |
| 581 | May–June 1810, sent off | 1,227, bucks and does | 50 |
| 618 | 30 June 1810 | 43 | 50 |
| 650 | 31 March 1811 | 817, bucks and does | 50 |
| 660 | 30 June 1811 | 246 | 50 |

Dressed skins, bucks and does together: 80 cents in June 1808, 75 in 1809 and the spring of 1810, 40 in September 1810 (p. 629), 62½ in June 1811. Five dressed bucks stood at $2 in July 1807 (p. 498), and 28 dressed skins at $1 in May 1808 (p. 503).

- **1806 is a dollar, now C.** The trading house's own list replaces a booklet that quoted it without naming it (`ohs-tribes`, removed), and its stock in July bears it out. An undated $1.25 from Poinsatte is dropped from the range.
- **1807–11 is 63 to 72 cents (derived), D.** From 1807 bucks and does are lumped together. The house sent off 403 bucks and 1,649 does in May and June 1807 (p. 482), and a doe was five eighths of a buck in 1806. So a buck is the mixed price divided by 0.699. That gives 63 cents in 1807, 72 in 1808, 67 in 1809, and 72 in 1810 and 1811.
- **This replaces the 60 cents first given for 1809** earlier the same day, which took bucks and does to be equal in number.
- The fall after 1806 is real, though its size depends on the mix. In July 1806 the two kinds averaged 66 cents, and from 1807 they were at 44 to 50.
- The buckskin's dates now run to 1811, the year of the last inventory found in the book.

### Pará's cacao (`X-BRK`), 1730–50

[Alden (1976)](https://www.jstor.org/stable/986517), appendix 1 (pp. 133–34), gives the price of cacao "f.o.b. Belém" for each year from 1730 to 1822. To 1755 it is drawn from a customs clerk's summary of the port's registers (AHU, Pará, cx. 38).

| Years | Réis an arroba |
| --- | --- |
| 1730 | 4,000 |
| 1731–34 | 4,800 |
| 1735 | 4,200 |
| 1736–39 | 3,600 |
| 1740, 1741, 1742 | 3,000, 2,800, 2,400 |
| 1743–44 | 1,500 |
| 1745–46 | 1,200 |
| 1747 | 800 |
| 1749, 1750 | 1,200, 1,000 |

- **Yearly, C, from 1730 to 1750.** No ship came in 1748, so that year is joined from its neighbours (E). This replaces the estimates for 1730 (2,400, E), 1733 (E), 1744 (1,250, D) and 1750 (D).
- **It agrees with what was held:** about 4,500 soon after 1729, the set rate of 4,800 in 1733, 1,250 to 2,500 in 1744 and ten tostões in 1752.
- **It isn't only the set rate.** The registers have 4,800 from 1731, and the set rate was raised to it in about September 1733. Cacao loaded for export was cleared and packed, so it may have been worth a little less in the town. That is why it is C and not B.
- The series stops here at 1750, when coin arrived and cacao ceased to be money. Alden's prices go on to 1822.
- [Dias](https://amazoniacolonial.site/wp-content/uploads/2025/02/Producao-agricola-e-extrativismo_Camila_Loureiro_Dias.pdf) repeats the 4,800 of 1731–35. Her 1,500 réis for 1730–55 is the price of sugar; a search engine gave it as cacao's.

### Looked for and not found

- **Guadeloupe, 1862–82, stays E.** The yearly reports on the colonial banks were searched on [Gallica](https://gallica.bnf.fr/ark:/12148/cb32745645h/date) in the browser. Those headed 1875, 1876, 1880 and 1882 were searched for "prime", and 1875 and 1882 for "change" or "mandats" too. The passages found give what the bank drew on Paris and not at what rate. The report for 1883–84 is the first found to state the rate for drafts at 90 days. Buffon (1979, p. 283) has the bank at 1% until June 1884, which fits the 1% carried.
- **French Guiana, 1880–81:** the report for that year has "le change sur France à un pour cent de prime" (p. 27). The app has no separate money for French Guiana; a lead if it is added.
- **Carolina's deerskins, 1719–31:** Purry's description of September 1731 counts skins and gives no price.
- **Chumash beads:** Woodward (1934) was not found online.
