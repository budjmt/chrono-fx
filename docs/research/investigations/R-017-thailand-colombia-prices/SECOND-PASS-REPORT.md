# R-017, second pass: prices in Thailand 1938–59 and Colombia 1931–37 (research report, 2026-12-17)

For ChronoFX, task R-017 from `BACKLOG.md`. Builds on [REPORT.md](REPORT.md) and the decision of 2026-12-10 to join
Colombia at 1932. Researched by: Claude Code (Opus 5.5), as a research agent.

Baseline: commit `1dc25318e08e814bb7fdbe156ea898e642c76e68`, `history-793a2fcedad2`.

Conventions: tiers as the app's. **Derived** marks arithmetic of mine. All printed figures used in the proposals
were read from the page image. Downloads are in the gitignored `.cache/research/R-017/`. Every transcribed figure is
in [second-pass-observations.csv](data/second-pass-observations.csv); the proposed values are in
[second-pass-proposed.csv](data/second-pass-proposed.csv); [check-second-pass.mts](data/check-second-pass.mts)
recomputes every derived figure below.

## Headline findings

1. **Colombia's 1932 join is supported.** The Banco de la República's index of 15 foods in 16 towns falls from 70 to 57, −18.57%. The app's estimate is −18.58%.
2. **Colombia's other Clio changes for 1933–36 are not.** Clio Infra has prices rising 38.4% in 1933. The Banco's index rises 1.8% and the Contraloría's Bogotá index 1.8%; both put the jump in 1934 (+39.7% and +37.6%). From 1931 to 1937 the app rises 50.1%, the Banco's index 30.0% and the Contraloría's about 18.8%.
3. **No all-items Colombian index exists before February 1937, as far as the Contraloría knew in 1936.** A replacement has to be a food index. The League's 16-town "cost of living", already in the app for 1924–31, also appears to be food only.
4. **Thailand's 1942 is found: 177, on 1938/39 = 100.** It is the Bank of Thailand's Bangkok cost-of-living index, as printed by Huff from Ingram. Two UN yearbooks give whole numbers that agree.
5. **One Bangkok index can run from 1938 to 1960,** where it meets the World Bank's series. That fills 1942, removes the break at 1943 and replaces Clio's 1943–59, whose wartime changes are wrong: 1944→45 is +17.9% in the app and +91.9% in the index.
6. **1943 is disputed.** The UN's whole numbers imply 218–228; Ingram's figure is 265.
7. **No Thai cost-of-living index before April 1938 was found.** The Thai yearbooks say their food table is the best approximation they have. It allows a check of the app's 1902–41 proxy, not a replacement.

## Sources found

| Key | Source | Licence or terms | Use | URL |
| --- | --- | --- | --- | --- |
| BR50, BR83, BR98, BR110, BR123, BR1939 | Banco de la República (Colombia), _Revista del Banco de la República_, nos. 50 (Dec 1931), 83 (Sept 1934), 98 (Dec 1935), 110 (Dec 1936), 123 (Jan 1938), and a 1939 issue | Not stated in the files; scans by the Biblioteca Luis Ángel Arango. Terms not verified | Figures, if the user accepts the terms | [50](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19855/20283), [83](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19694/20123), [98](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19684/20113), [110](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19659/20088), [123](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19599/20028), [1939](https://publicaciones.banrepcultural.org/index.php/banrep/article/download/19594/20022) |
| CON1936, CON1937 | Contraloría General de la República, _Boletín de Información Económica y Estadística_, March 1936 and November 1937 | Not stated | Check only | [1936](https://biblioteca.dane.gov.co/media/libros/BOL_MAR_1936-33.PDF), [1937](https://biblioteca.dane.gov.co/media/libros/BOL_NOV_1937-33.PDF), read through the Wayback Machine |
| ANA1936, CON1939 | Contraloría, _Anales de Economía y Estadística_, vol. 1 no. 1 (1936) and vol. 2 no. 2 (April 1939) | Not stated | Check only | [1936](https://biblioteca.dane.gov.co/media/libros/BOL_01_1936_01.PDF), [1939](https://biblioteca.dane.gov.co/media/libros/BOL_02_1939_02.PDF), read through the Wayback Machine |
| LON1931 | League of Nations, _Statistical Year-Book 1931/32_, table 135 a) | As the app's `lon-syb-1931-32` | In the app | [PDF](https://deriv.nls.uk/dcn23/1912/5385/191253851.23.pdf) |
| UN1951, UN1952, UN1958, UN1961 | United Nations, _Statistical Yearbook_ 1951, 1952, 1958 and 1961 | United Nations publication, as the app's `un-syb-1961` | Figures | [1951](https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB3.pdf), [1952](https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB4.pdf), [1958](https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB10.pdf), [1961](https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB13.pdf) |
| IBRD1950 | World Bank, _Economic Report on Thailand_ (1950) | Public on the Bank's document site. Terms not verified | Figures, if accepted | [PDF](https://documents1.worldbank.org/curated/en/902711468119358584/pdf/669970SR0Box260c0report0on0Thailand.pdf#page=25) |
| HUFF2020 | Gregg Huff, _World War II and Southeast Asia_ (2020), tables 8.3 and 9.1 | In copyright | One or two figures, cited | Read from a copy in the user's cache |
| TSY1937, TSY1939, TSY1945, TSY1955 | Thailand, _Statistical Yearbook_, B.E. 2478–79, 2480–81, 2482–87 and 2488–98 (vol. 2) | National Statistical Office site. Terms not verified | 1948–52 figures, if accepted; the rest check only | [2478–79](https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2478-2479/), [2480–81](https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2480-2481/), [2482–87](https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2482-2487/), [2488–98](https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2488-2498-V2/) |

## Colombia

### What each index covers

| Index | Places | Goods | Households | Base |
| --- | --- | --- | --- | --- |
| Banco, "precio de algunos artículos alimenticios" | 16 towns | 15 foods, equal quantities | None: it has no family budget | 1923 = 100 |
| Contraloría, "precios del mercado de víveres" | Bogotá | 63 food prices to 1936, 55 from 1937 (17 "world", 38 "national"), geometric mean | None | January 1930 = 100 |
| Banco, workers' cost of living | Bogotá | All items | Workers | February 1937 = 100 |

The 15 foods are rice, beans, wheat flour, maize, coffee, beef, pork, lard, milk, eggs, panela, sugar, plantains,
potatoes and yuca.

### Yearly figures

| Year | Banco, 16 towns | Change | Contraloría, Bogotá (mean of months, **derived**) | Change | App's change |
| --- | --- | --- | --- | --- | --- |
| 1931 | 70 | −15.66% | 74.00 | −22.00% | −12.64% |
| 1932 | 57 | −18.57% | 56.10 | −24.19% | −18.58% |
| 1933 | 58 | +1.75% | 57.13 | +1.83% | +38.41% |
| 1934 | 81 | +39.66% | 78.62 | +37.64% | +16.49% |
| 1935 | 84 | +3.70% | 78.72 | +0.13% | −4.72% |
| 1936 | 90 | +7.14% | 83.94 | +6.63% | +20.05% |
| 1937 | 91 | +1.11% | 87.88 (linked) | +4.69% | 0 (Clio blank) |
| 1938 | 102 | +12.09% | – | – | +12.69% |

- Banco 1931–32: "Total" row, BR98, p. 440 (PDF p. 14). 1933: BR110, p. 451 (PDF p. 22), "INDICE (1923=100)". 1934–38: BR1939, p. 307 (PDF p. 10), "Indice total".
- Contraloría months: CON1937, p. 58 (PDF p. 56), "INDICE TOTAL EN BOGOTA". Printed yearly means, CON1939, p. 62: 57.3, 78.6, 78.7, 83.9, 92.1 and 98.1 for 1933–38.
- The 1937 link is **derived**: 92.1 × 87.4 / 91.6. The source prints December 1936 as 87.4 on the old basis and 91.6 on the new one, "para poder eslabonar el sistema de base antiguo con el nuevo".

### The overlap at 1937–38

The Banco's food index rises 12.09% from 1937 to 1938. Its workers' cost of living, which the app follows through the
League, rises 12.62% (100.6 to 113.3). So the food index can meet the app's series at 1937.

### The League's series is a food index

BR50, p. 447, prints the "INDICE GLOBAL DEL COSTO DE LOS VIVERES" of 16 towns. Simple means of its towns (**derived**)
are 99.9, 105.5, 125.3, 116.4, 119.7, 111.7 and 87.3 for 1924–30, and 68.9 for October 1931. The League prints 100,
102, 125, 112, 117, 112 and 87, and 69. Five of the eight match to the whole number. 1925, 1927 and 1928 are 3 to 4
points lower in the League's table. That these are one series is therefore an inference from the same towns, the same
base (the first half of 1923) and the matching years. The difference in the other three is unexplained.

The Contraloría wrote in March 1936 (CON1936, PDF p. 7): "El Banco de la República inició una publicación de números
índices de precios de productos alimenticios de las principales plazas del país", and "Los índices de estos grupos no
tienen ninguna ponderación". It lists two other Banco series, both from July 1933: prices of common goods in Bogotá and
rents in Bogotá. Then: "Fuera de estas referencias no tenemos conocimiento de ninguna otra investigación".

### How much food alone may mislead

From December 1933 to 1937 (**derived**), Bogotá food rose ×1.360, rents ×1.313 (BR123, p. 28) and common goods ×1.204.
Weighted by the 1936 workers' survey (food 65.7, housing 16.2, clothing 5.4; ANA1936, p. 59), the three rise ×1.342.
Over those years food alone is close to the wider measure. Nothing tests 1931–33, when food fell and recovered most,
because rents and clothing start in July 1933.

### Proposed tier

**C** for 1932–36. The source is contemporary and official, and a second one agrees on every direction. But it is food
only, unweighted, and the two differ by 11 points in their rise over 1931–37.

## Thailand

### What each index covers

| Index | Place | Goods | Households | Base |
| --- | --- | --- | --- | --- |
| Bank of Thailand, via IBRD, Huff/Ingram and the UN | Bangkok | All items | UN: "Clerical workers in Bangkok" | April 1938 – March 1939 = 100 |
| Thai yearbook, ch. XIV table 3 | Bangkok | Food, clothing, rent, fuel and light, miscellaneous | "Low-salaried workman" | Same month of 1948 = 100 |
| Thai yearbook, contract foods | One government institution | 18 foods, simple average | None | 1937–40 = 100 |

### Yearly figures, 1938–49

| Year | IBRD | Huff, from Ingram | UN 1952 (1948 = 100) | UN 1958 (1953 = 100) | Contract foods | App now |
| --- | --- | --- | --- | --- | --- | --- |
| 1938 | 100 | – | 8 | 6 | 99 | 49.06 |
| 1939 | – | – | 8 | 6 | 104 | 46.86 |
| 1940 | 113 | – | 9 | – | 119 | 60.51 |
| 1941 | 131 | 131 | 11 | – | 158 | 100 |
| 1942 | – | **177** | 14 | 11 | 214 | blank |
| 1943 | – | 265 | 18 | 13 | 362 (10 foods) | 2.002, new scale |
| 1944 | 470 | 470 | 38 | 28 | 526 (11 foods) | 3.745 |
| 1945 | 902 | – | 72 | 54 | 1,353 | 4.417 |
| 1946 | 1,070 | – | 86 | 64 | – | 5.206 |
| 1947 | 1,250 | – | 100 | 74 | – | 6.054 |
| 1948 | 1,250 | – | 100 | 74 | – | 5.842 |
| 1949 | 1,200 | – | 96 | 71 | – | 5.907 |

- Huff, table 9.1, p. 344 (PDF p. 375): "Ingram derives his data from Bank of Thailand figures and specifies that these are for the cost of living and based on the family budget of white-collar workers and wage earners in Bangkok." Huff labels the base 1937/38; the IBRD dates it 1938/39. The figures for 1941 and 1944 are the same in both.
- UN 1952, table 154, p. 403: 1938 and 1939 are "Twelve months beginning April of year stated"; 1940 is "Based on fewer than 12 months".
- Contract foods: TSY1945, p. 552, "TOTAL 18 ARTICLES (Simple Average)". I recomputed all ten averages from the goods; all match.

### 1942

On the IBRD's scale (**derived**, from the rounding limits of the 1944–49 overlap), the UN 1952 figure of 14 means
168.0–181.5 and the UN 1958 figure of 11 means 176.2–193.8. Both allow only 176.2–181.5. Ingram's 177 lies inside.
The 1941→42 rise is then 35.1%. The Thai yearbook's 18 contract foods, a separate source, rose 35.8%.

The first pass noted a rise of 17.7% for 1942. That comes from a table in which 112.9 and 132.9 stand beside 1941 and 1942. They look like the
index for 1940 and 1941 (113 and 131) set one year late. This is my inference; the Bank's report for 1945 was not read.

### 1943

The same method gives 217.7–231.5 (UN 1952) and 209.8–227.5 (UN 1958), so 217.7–227.5 in common. Ingram's 265 is
outside it. The ten contract foods priced in both years rose 60.4%, against 27.1% for 177→225 and 49.7% for 177→265.
The foods lean towards 265, and the two official yearbooks to about 225. Neither source explains the difference.

### 1948–60

The Thai yearbook's monthly index (TSY1955, pp. 502–503), averaged by year (**derived**) and put on 1953 = 100, gives
74.2, 71.4, 73.5, 81.8, 89.9, 100, 99.1 and 104.5 for 1948–55. The UN's yearbooks print 74, 71, 73, 82, 90, 100, 100
and 105. All are within one point. UN 1961, table 162, p. 485, carries the index on: 111, 118, 124, 119 and 118 for
1956–60. The app's own series is Clio's, with 1957 blank there and taken as 0%. It falls 7.2% in 1954, where the
Thai yearbook has −0.9%.

### Before 1938

The Thai yearbooks of 1937, 1939 and 1945 print no cost-of-living index. TSY1945, p. 545, says: "The best approximation
of the trend in the cost of foods basic in the Siamese diet is given in Table 4", the contract foods, and that the group
indexes "should not be taken to represent an index of trend in the cost of living".

| Span (**derived**) | App's proxy (rice and cloth) | 18 contract foods | Bangkok cost of living |
| --- | --- | --- | --- |
| 1915 → 1938 | ×0.805 | ×0.756 | – |
| 1931 → 1938 | ×1.076 | ×0.944 | – |
| 1938 → 1941 | ×2.039 | – | ×1.310 |

Over long spans the proxy and the foods agree within about 14%. Over 1938–41 the proxy overstates the rise by more than
half, because rice rose much faster than the rest.

### Proposed tiers

- **C** for 1938, 1940–42 and 1944–45. Official index, one city. Huff (p. 424) quotes contemporaries that the figures are "lower than most people would consider as representing the actual level of prices".
- **D** for 1939, known only as the UN's 8, the same whole number as 1938 (93–106), and for 1943.
- **B** for 1946–59: official, two or more printings agree, Bangkok only. Other one-city indices in the app are B.

## Quantitative impact

Values by year are in `second-pass-proposed.csv`. Conversions of 100 units by the country's own prices, replayed in
memory with the app's own `convert`:

| Conversion | App now | Proposed | Difference |
| --- | --- | --- | --- |
| COP 1931 → COP 1932 | 81.42 D | 81.43 C | +0.0% |
| COP 1932 → COP 1933 | 138.41 D | 101.75 C | −26.5% |
| COP 1931 → COP 1937 | 150.15 D | 130.00 C | −13.4% |
| COP 1932 → COP 2025 | 4,681,740 D | 4,052,900 C | −13.4% |
| COP 1929 → COP 2025 | 2,586,500 D | 2,239,430 D | −13.4% |
| COP 1932 → USD 2025 | 1,155.09 D | 999.94 C | −13.4% |
| THB 1940 → THB 1941 | 165.26 C | 115.93 C | −29.8% |
| THB 1941 → THB 1942 | unavailable | 135.11 C | new |
| THB 1942 → THB 1943 | unavailable | 127.12 D | new |
| THB 1944 → THB 1945 | 117.92 C | 191.91 C | +62.7% |
| THB 1944 → THB 1949 | 157.70 C | 255.76 C | +62.2% |
| THB 1948 → THB 2025 | 2,095.23 C | 1,905.98 B | −9.0% |
| THB 1938 → THB 2025 | unavailable | 23,824.8 D | new |
| THB 1925 → THB 2025 | unavailable | 12,262.8 D | new, only if the proxy is joined |

- **Colombia:** five years replaced (1932–36). Every level to 1931 moves up by ×1.155, so conversions from those years to later ones fall by 13.4%. Changes within 1880–1931 and from 1937 stay the same.
- **Thailand:** 22 years replaced or filled (1938–59). One is new, 1942. The break at 1943 goes. Conversions by US prices do not change (checked for 1938).
- **Risk:** Colombia's 1932–36 becomes a food index. Thailand's 1902–37 would gain conversions to today that rest on a rice-and-cloth proxy.
- The replay models the builder's chaining. I did not run the builder, so its later steps (`repairCpi`, `doubtCpi`) are untested on these values.

## Problems found in sources

- BR98 prints 84 for 1934. BR110's months average 81.25, and both BR110 and BR1939 print 81. I use 81.
- The Contraloría's printed mean for 1933 is 57.3; its printed months average 57.1. The other years agree.
- CON1939 prints June 1936 as 81.6; CON1937 has 84.6. Only 84.6 gives the printed yearly mean, 83.9.
- UN 1951 has 37 for 1944, where UN 1952 has 38 and the IBRD's 470 gives 37.6. No single scale fits UN 1951, so it is not used for limits.
- TSY1945's 1943 and 1944 averages cover 10 and 11 foods out of 18. They cannot be compared directly with other years.

## Unverified leads

- **James C. Ingram, _Economic Change in Thailand since 1850_ (1955), p. 164.** The printed origin of 177 and 265. The archive.org copy is for lending only, and its search returned nothing.
- **Bank of Thailand, _Yearly Report_ for 1945, p. 26.** Would settle 1939, 1942 and 1943. Not found online.
- **López Uribe, CEDE 2008-25, Universidad de los Andes.** May hold a Bogotá index for 1900–50. Behind a bot check; not opened.
- **Johns Hopkins, _Studies in Applied Economics_ no. 213, and Shenoy's IMF paper on Thailand.** Both refused automated requests.

## Gaps

- Colombia: an all-items index for 1931–36. None is known; rents and clothing would be needed for 1931–33.
- Thailand: 1939 to more than one figure, the right value for 1943, and any cost of living before April 1938.
- Whether the Bangkok index used official or market prices in the war. Contemporaries suggest it was too low.
- Licence terms of the Revista, the IBRD report and the Thai yearbooks.

## Searched without result

- Thai yearbooks of B.E. 2480–81 and 2478–79 (contents) and 2482–87 and 2488–98 (contents and price chapters): no index before 1948. The sampled pages of 2474–75 and 2476–77 held none either, but I did not search those volumes in full.
- UN yearbooks for 1948 and 1949–50: Siam only from 1947, on 1937 = 100, with nothing for the war.
- ECAFE, _Economic Survey 1947_, p. 202: one figure, 1,037 for December 1946 (1938 = 100).
- World Bank reports on Thailand from 1949–50 beyond the one cited, and an ANU paper on Bangkok welfare: no yearly index.
- Web searches for a Colombian cost of living in 1931–36 (GRECO, Urrutia, Pardo, theses): only the Banco's food index, copied.
- DANE's library site did not answer. Its files were read from the Wayback Machine.
