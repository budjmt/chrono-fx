# R-007 · Four CPI outliers and adjacent comparisons

The [baseline register](data/extreme-moves.csv) records all 13 named year effects
from `history-eadc6b0213b9` at `844ba8c`. They are still tier D. The values below
are annual changes calculated as `100 × (current index / previous index − 1)`,
unless the source prints a percentage change directly.

## Thailand, 1913, 1920 and 1931

Williamson, *Real Wages and Relative Factor Prices in the Third World 1820–1940:
Asia*, discussion paper 1844, Appendix Table 8.2, printed and PDF p. 61, gives
141.4→107.2 in 1912→13, 355.2→133.3 in 1919→20, and 129.0→74.8 in 1930→31
(1915 = 100). The page image reproduces the shipped changes of −24.19%,
−62.47% and −42.02% at rounded precision. The methods on p. 58 trace the prices
and weights to Feeny and describe a rice-and-shirting worker proxy. The precise
match extends the same-series finding already established for 1938–41 in
[R-017](../R-017-thailand-colombia-prices/REPORT.md). It resolves the immediate
suspicion of a transcription error in those app cells. Read the original Feeny
input series and independent local prices before revising the tier or claiming
the same fall for a wider household basket. Reuse permission for the published
appendix data remains unverified. [Worksheet appendix](https://seadelt.net/Asset/Source/Paper_ID-117_No-01.pdf#page=61)

The 2011 Clio inflation source note lists Thailand only from 1921 under
Reinhart. The shipped early values independently identify the contents of the
run by exact comparison to the published proxy, while the precise transmission
route into the Clio download still needs a version-specific file reference.
Use the proof of numeric agreement in the source note and avoid claiming an
independent price survey. The downloaded `Inflation.docx` text extract also names Reinhart for China 1639–2010 and Colombia 1863–2010.
[Clio metadata](https://clio-infra.eu/Indicators/Inflation.html) · [Clio source note](https://clio-infra.eu/docs/Inflation.docx)

## China, 1912

John R. Raeburn, “Changes in China's Price Level Since 1871”, *Economic Facts*,
1937, printed p. 289 / PDF p. 17, Table 1. I checked the page image for the
“Prices in silver” column: 1911 = 106, 1912 = 103, 1913 = 100. The 1912
wholesale benchmark fell 2.83%, compared with the app's 51.05% fall. The gold
column changes 95→104 (+9.47%). These 15 wholesale commodities are a distinct
basket and measured in a declared metal unit. The contrast warrants checking
the original Clio/Reinhart source, reporting currency and city scope before
constructing a replacement. Allen et al. describe Beijing household retail
sources for both years. Their raw comparison remains unverified. The scan
licence for redistribution was outside this comparison. [Raeburn table](https://upload.wikimedia.org/wikipedia/commons/8/8a/NLC404-01J001452-36332_%E7%B6%93%E6%BF%9F%E7%B5%B1%E8%A8%88_1937%E5%B9%B47%E6%9C%9F.pdf#page=17) · [Allen et al. methods](https://cei.ier.hit-u.ac.jp/English/pdf/wp2009-3.pdf#page=39)

## Colombia, 1902 and 1921

López Mejía, “La estabilización de la economía colombiana después de la Guerra
de los Mil Días”, *Banco de la República: antecedentes, evolución y estructura*,
Cuadro 4 (printed p. 138 / chapter PDF p. 7), reports 1902 inflation of
127.8% for Palacios's Hacienda Jonás ration and 338.6% for an index of seven
Bogotá foods based on Pardo. The annex explains the baskets. Both explicitly
conflict with the shipped decline of 29.41%, and the repository archive's
separate narrative corroborates an inflationary episode. Cuadro 7 reports
1921 declines of 19.1% (Pardo foods, table) and 25.7% (López Medellín foods),
versus the app's 29.74% decline. The Bogotá magnitude also differs between
the chapter narrative and its table. The 1921 direction is supported for local
food prices. These cells are indexed text only. The direct download returned
a CAPTCHA HTML page and the document tool's screenshot failed. Obtain the
page images and confirm comparable currency, original sources and rights
before recommending a numerical change. [Cuadro 4](https://repositorio.banrep.gov.co/bitstreams/48932e90-94bd-4f47-823b-16af0f635dd0/download#page=7) · [Chapter and annex](https://repositorio.banrep.gov.co/bitstreams/48932e90-94bd-4f47-823b-16af0f635dd0/download#page=32) · [Central-bank overview](https://www.banrep.gov.co/es/chee-37)

## Quantitative impact

For a comparable 100-unit basket, the Thai proxy yields 75.81, 37.53 and
57.98 at the three endpoints. These are the same ratios currently used.
The China wholesale basket's 1911→12 calculation yields 97.17 versus
48.95 in the app. The cited Colombian 1901→02 ration and food benchmarks
give 227.80 and 438.60 versus 70.59 in the app. These are scoped, derived
comparisons. The China and Colombia source definitions differ from a
verified national household CPI. No numeric candidate is proposed, so
no annual observation or conversion is added. The verified Thai source
can improve the documentation. Investigate the anomalous signs before
altering China or Colombia. Colombia 1930, Cuba 1932, Venezuela 1921,
the Philippines 1946–47, Greece 1902 and South Africa 1902 remain at baseline.
