# R-112: Macau's retail prices, 1939–1952 (report and handoff, 2026-12-18)

For ChronoFX, task [R-112](../../BACKLOG.md#r-112). Researched by Claude Code (Opus 5.5). Baseline: `66a56d04`. **Integrated
2026-12-18**, as recommended. **Derived** marks arithmetic of mine.

## Answer

Portugal's statistical institute printed a retail price index for Macau on 1939 = 100. The task knew of 1940–49; later editions
carry it to 1952. It can't join the app's series, which starts in 1988: nothing was found for the years between. It can stand
alone, as the old runs of Cuba and Korea do, so that amounts can be compared within 1939–1952.

| 1939 | 1940 | 1941 | 1942 | 1943 | 1944 | 1945 | 1946 | 1947 | 1948 | 1949 | 1950 | 1951 | 1952 |
| ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| 100  | 124  | 256  | 493  | 800  | 928  | 806  | 622  | 551  | 594  | 519  | 535  | 597  | 666  |

The three parts (animal food, vegetable food, hygiene with light and heating) are in
[data/macau-retail-index.csv](data/macau-retail-index.csv).

## Sources

All by the Instituto Nacional de Estatística, Lisbon; scans without a text layer, read from the page image. The copies are those
R-107 downloaded.

| Edition | Table | Page (PDF page) | Macau's years |
| ------- | ----- | --------------- | ------------- |
| _Anuário Estatístico do Império Colonial_ 1947–48 | 74, "Índices de preços a retalho nas capitais de algumas colónias", "Macau. Base: 1939 = 100" | 151 (153) | 1940–47 |
| The same, 1949 | 78 | 117 (121) | 1940–48 |
| _Anuário Estatístico do Ultramar_ 1950–51 | continues on the facing page | 211 (215) | 1940–50 |
| The same, 1952 | as above | 161 (165) | 1941–50 |
| The same, 1953 | as above | 183 (189) | 1941–52 |

**Terms:** none printed in the front or end pages of the 1949 and 1953 volumes.

## Checks

- **The editions agree** on every total they share.
- **1941:** the middle digit is hard to read in the bold type. The 1953 edition is clearest: 256.
- **1943, vegetable food:** 1,006 in the first two editions, 2,006 in the last three. With one set of weights (69, 19 and 12 per
  cent, fitted to the other years, **derived**), the total would be 817 with 1,006 and 1,007 with 2,006. It is printed as 800, so
  1,006 is right and 2,006 a misprint. The total isn't affected.
- **1948:** the same weights give 552, not 594. Every edition has 594, which is also the figure for animal food. A copying slip
  is possible, not shown.

## Limits

- Retail prices in the capital of food, fuel and household goods. No rent, clothing or services.
- The yearbooks don't say how it was made, or whose shops and whose spending it covers.
- 1942–45 is the time of shortage and refugees; official prices may not be what people paid.
- 1953 is blank in the 1953 edition.

## Searched without result

- Web searches for the _Anuário Estatístico do Ultramar_ after 1953, and for any Macau price index before 1988.
- The yearbooks for 1943–46 have retail prices of single goods, but no index.

## Recommendation

1. Add 1939–1952 as a run of its own with a break after it, in `scripts/data/sources/un-yearbooks.ts` (`YEARBOOK_CPI`), tier C, and D
   for 1942–45 and 1948. Cite the 1953 edition for 1941–52 and the 1949 one for 1940. Not run through the build.
2. The user decides whether to ship figures from yearbooks whose terms haven't been checked.

## Lead

The same tables have Praia, Bissau, São Tomé, Luanda and Lourenço Marques, 1940–53. The app has no prices before 1980 for any of these
countries. See [R-114](../../BACKLOG.md#r-114).
