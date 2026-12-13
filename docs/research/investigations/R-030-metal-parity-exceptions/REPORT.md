# R-030: Metal parities: Argentina's paper peso and Cuba 1849–83 (research report, 2026-12-13)

- **Builds on:** the yen part answered by Claude Code on 2026-12-11, and `scripts/data/sources/williams.ts`.
- **Researched by:** Claude Code research subagent (Claude Opus 5.5), in the Codex research role. The harness blocked
  it from writing this file; Claude Code saved its returned text on 2026-12-13.
- **Baseline:** `53eb213`, `history-c699bfe35e4c`. Clio from `.cache/sources/clio-fx-gbp.xlsx` and
  `clio-fx-usd.xlsx`.
- **Downloads:** `.cache/research/R-030/{williams,tornquist,mulhall,garrigos,agote,roldan,wiki}/`, 2026-12-13.
- **Data:** [data/metal-parity-exceptions.csv](data/metal-parity-exceptions.csv),
  [data/agote-1883-london.csv](data/agote-1883-london.csv), [data/roldan-cuadro-iv2.csv](data/roldan-cuadro-iv2.csv).

## Headline findings

1. **Argentina 1885 onwards is already handled.** The 1885–98 mismatch with gold is the paper's premium on gold,
   which the app takes from Williams; Clio's gold pesos are excluded. In 1899–1913 the app is within 1.3% of 2.3557
   per US dollar (**derived**: 1.504632 ÷ 1.451613 ÷ 0.44). From 1914 the Caja de Conversión stopped delivering gold.
   No change.
2. **ARM has no rate for 1881–84** (the catalog's validFrom is 1881). The paper was convertible at par from July
   1883 to January 1885.
3. **1883 market quotes were 3.8% stronger than mint parity.** Agote's 24 fortnightly London quotes (p. 346, page
   image) give a mean of 49.458d, so 4.8526 per £ (**derived**). Parity is 47.578d, or 5.0443 per £. Paris shows the
   same gap: about 5.2 francs per $ oro against a 5.00 par.
4. **Clio's Argentina is in three units.** 1846–63 (2.76–3.15) is unidentified (Mulhall gives 2 to 2½d per paper
   peso for 1853–63). 1864–83 (4.77–4.94) is pesos oro or fuertes per £ (Agote 1883 agrees within 0.5%). 1884 (4.511)
   is anomalous. 1885 onwards is gold pesos.
5. **Clio's Cuba 1849–83 is not one unit.** Gold parity is 5.347 per £. Clio is 12–25% stronger in 1849–72. In
   1869–74 Clio ≈ 4.4444 × (1 + the notes' gold premium), an inference: 1874 gives 119.2% against Roldán's 119.5%
   (Cuadro IV.2, p. 74, page image). In 1875–83 it is 4.6–4.9 while notes were at 100–136% premium.
6. **Cuba had gold coin with convertible notes until 1872.** From 1872 the notes of the Banco Español de La Habana
   depreciated, to a 194% loss at the worst (1874-06-26). Roldán's Cuadro IV.2 gives the premium twice a year for
   1869–81.

## Sources

| Key           | Source and locator                                                                                                                                                                                       | Licence and use                                      |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| williams-1920 | J. H. Williams, _Argentine international trade under inconvertible paper money_ (1920), pp. 29–35, 49. https://archive.org/details/argentineinterna00willuoft                                            | Public domain. Already the app's `williams-1920`.    |
| agote         | P. Agote, _Informe del Presidente del Crédito Público sobre la deuda pública, bancos y emisiones de papel moneda…_, "Continuación de los cambios sobre Europa", pp. 336–346. https://archive.org/details/informesobrelad00cubagoog | Public domain. archive.org dates it 1881; the table runs to December 1883. |
| tornquist-1919 | Ernesto Tornquist & Co., _The economic development of the Argentine Republic in the last fifty years_ (1919), "Monetary system of the Argentine Republic". https://archive.org/details/economicdevelopm00torn | Public domain.                                       |
| mulhall-1869  | Mulhall, _Handbook of the River Plate_ (1869), pp. 71–72. https://archive.org/details/handbookriverpl03mulhgoog                                                                                          | Public domain. Text layer only.                      |
| mulhall-1875  | Mulhall, _Handbook of the River Plate republics_ (1875), Appendix, pp. 412–413. https://archive.org/details/cu31924098118288                                                                              | Public domain. Text layer only.                      |
| garrigos-1873 | Garrigós, _El Banco de la Provincia_ (1873). https://archive.org/details/elbancodelaprov00garrgoog                                                                                                       | Public domain. Anecdotal.                            |
| roldan-2004   | I. Roldán de Montaud, _La banca de emisión en Cuba (1856-1898)_, Banco de España, Estudios de Historia Económica 44 (2004). Printed page = PDF page + 2. https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/EstudiosHistoriaEconomica/Fic/roja44.pdf | © Banco de España, free download. Short quotes and figures only. |
| wiki          | Wikipedia, "Argentine peso" and "Argentine peso moneda corriente"                                                                                                                                         | Read through a summarising fetch tool; recheck.      |
| us-mint-1912  | US Mint Annual Report for 1912, p. 130 (`us-mint-ar-1912`)                                                                                                                                               | Public domain.                                       |

## Key quotes

- **Williams p. 33:** "the units to be the gold peso, of 24.89 grains, 9/10 fine, and the silver peso, of 385.8
  grains, 9/10 fine".
- **Williams p. 34:** "the old legal tender notes to be replaced by so-called "metallic notes" (i. e., gold notes) at
  the ratio of twenty-five of the old for one of the new".
- **Williams p. 35:** "the period during which paper was convertible and on a par with gold was of only eighteen
  months duration"; "In January, 1885, President Roca … found himself forced to decree the suspension of
  conversion".
- **Williams p. 49:** "In the first period, January to December, 1884, the exchange is in terms of gold; gold is also
  the basis of the currency; paper is convertible into gold at par."
- **Williams p. 29:** "The bank was to deliver, through this bureau, 25 pesos in legal tender notes for one peso in
  gold, and vice versa. This office functioned from February, 1867, to May, 1876."
- **Williams p. 30:** "assigns to the paper peso a value of about four cents gold" (end of 1881).
- **Tornquist:** "the unit being the "peso oro" (gold $) weighing 1.6129 grams at the rate of 9/10 of fine gold";
  "One £ sterling 5.04 peso oro"; "One Eagle ($ 10 U. S. A.) 10.364"; "The legal value of the "peso papel" represents
  44 "centavos" gold, which rate has been fixed by the Law N° 3871 of 4th. November 1899"; "by virtue of laws Nos.
  9481 of 9th August 1914 and 9506 of 30th September 1914 … the delivery of gold against paper money has been
  temporarily suspended".
- **Mulhall 1875 pp. 412–413:** "the sovereign being taken for $4: 90c. silver, or for $122½ paper".
- **Wikipedia, "Argentine peso":** "with 17 pesos fuerte equal to one Spanish ounce (27.0643 g) of 0.916 fine gold";
  "1 peso moneda nacional = 8 reales = 1 peso fuerte = 25 peso moneda corriente".
- **Roldán p. 23:** "en Cuba a la onza de oro o doblón se le atribuyó artificialmente un valor de 17 pesos". Note 31:
  "En España valía 25 pesetas; en Cuba, 5,30 pesos, es decir, 26,5 pesetas."
- **Roldán p. 24 n. 32:** "El peso fuerte, con 1.52160681 gramos de peso y ley de 900 milésimas, era la unidad
  monetaria."
- **Roldán p. 56:** "Durante todo el año 1865 el cambio sobre Londres se había mantenido en un 18%".
- **Roldán p. 73:** "El 26 de junio de 1874 el billete tocó fondo, cotizándose con una pérdida del 194% respecto del
  oro."
- **Roldán p. 96:** "La depreciación del signo monetario … no comenzó hasta 1872 y fue consecuencia de las emisiones
  de guerra."
- **US Mint 1912 p. 130:** "Cuba has no national currency, United States currency being the official money."

## Derived figures

- Gold peso of 1881: 1.451613 g fine → 5.0443 per £ (47.578d) and 1.0365 per US dollar.
- Peso fuerte by Wikipedia's definition: 27.0643 × 0.916 ÷ 17 = 1.4583 g, 0.5% from the gold peso.
- Cuban peso: 1.52160681 × 0.9 = 1.36945 g fine → 5.347 per £ and 1.0987 per US gold dollar. The centén gives the
  same: 7.258065 g ÷ 5.30.
- Cuba, inference: 1865 at an 18% premium on the old nominal par of 4.4444 gives 5.244 per £, 1.9% from parity.
  That the par is the base of the quotes is not in Roldán and is unverified.

## Comparison with the app

| Period       | App now    | Proposed                   | Note                                              |
| ------------ | ---------- | -------------------------- | ------------------------------------------------- |
| ARM 1881–82  | none       | 1.0365, tier C (optional)  |                                                   |
| ARM 1883–84  | none       | 1.0365, tier B             | The market rate (0.9971) would be 3.8% stronger.  |
| ARM 1885     | 1.42004, B | unchanged                  | Same parity base, so no step between 1884 and 1885. |
| CUP before 1915 | none    | decision                   |                                                   |

Impact: ARM gains two to four years, none changed; 100 ARM in 1883 = US$96.48 at parity, US$100.29 at Agote's
market rate. CUP at gold parity: 100 pesos in 1860 = US$91.01, against US$106.83 at Clio's figure. For amounts in
notes in 1874–80, the gold rate overstates value by about 2 to 2.6 times.

## Problems in sources

Clio's Argentina mixes three units, and its 1884 fits none. Clio's Cuba 1849–83 is mixed; 1856 (3.986) is an
outlier. Agote's archive.org date (1881) is wrong for this edition. Wikipedia's onza fineness (0.916) is unchecked;
nothing proposed depends on it. Mulhall's OCR is poor.

## Unverified leads

Denzel (2010), Clio's source (inaccessible); Agote pp. 336–344 (1873–81, downloaded, not transcribed); Bolsa de
Comercio, "Cuadros estadísticos de los precios de la onza de oro sellada" (1864), cited by Garrigós p. 52 n. 3;
Roldán de Montaud (1990), pp. 85–102; _The Banker's Magazine_ (July 1881), p. 17; Burgin (1946) and Irigoin (2000).

## Searched without result

archive.org: "historia monetaria" with "argentin*", Hansen's "moneda", "Anuario Pillado", "billetes" with Cuba.
Tornquist: no premium table before 1915. US Mint 1912: no onza value. The Wikipedia API was rate-limited on
2026-12-13.
