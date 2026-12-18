# R-114: Prices in Portugal's African colonies, 1939–1978 (report and handoff, 2026-12-18)

For ChronoFX, task [R-114](../../BACKLOG.md#r-114). Researched by Claude Code (Opus 5.5); integrated the same day. **Derived** marks
arithmetic of mine.

## Answer

| Country            | Capital         | Index found | The app starts | Can it join?                                                     |
| ------------------ | --------------- | ----------- | -------------- | ---------------------------------------------------------------- |
| Cape Verde         | Praia           | 1939–1978   | 1980           | By an estimate: only 1979 is missing                             |
| Mozambique         | Lourenço Marques | 1939–1976  | 1980           | No: 1977–79 have only an assumed 2% a year                       |
| Angola             | Luanda          | 1939–1962   | 1990           | No. A later index (1965 = 100) has 1971–73 only                  |
| Guinea-Bissau      | Bissau          | 1939–1952   | 1980           | No                                                               |
| São Tomé and Príncipe | São Tomé     | 1939–1953   | 1986           | No                                                               |

Cape Verde and Mozambique lack 1940; São Tomé lacks 1941–43. The chained series, on 1939 = 100 (derived), are in
[data/chained.csv](data/chained.csv), the printed figures in [data/readings.csv](data/readings.csv).

| 1939 = 100    | 1945 | 1950 | 1953 | 1960 | 1970 | Last        |
| ------------- | ---- | ---- | ---- | ---- | ---- | ----------- |
| Cape Verde    | 150  | 226  | 213  | 238  | 326  | 1,424 (1978) |
| Mozambique    | 169  | 196  | 205  | 207  | 263  | 453 (1976)  |
| Angola        | 200  | 204  | 195  | 197  | –    | 213 (1962)  |
| Guinea-Bissau | 221  | 249  | –    | –    | –    | 254 (1952)  |
| São Tomé      | 194  | 177  | 167  | –    | –    | 167 (1953)  |

## Sources

All read from page images. The quotation for each is its table heading.

| Source | Tables and pages | Terms |
| ------ | ---------------- | ----- |
| Instituto Nacional de Estatística, _Anuário Estatístico do Ultramar_ 1953 | 81, "Índices de preços a retalho nas capitais de algumas províncias ultramarinas", "Base: 1939 = 100", pp. 182–183 (PDF 188–189) | None printed; as `ine-ultramar-1953` |
| The same, 1950–51, and _Anuário Estatístico do Império Colonial_ 1949 | 87, p. 210 (PDF 214); 78, p. 116 (PDF 120): 1940 only | The same |
| United Nations, _Statistical Yearbook_ 1961, 1962, 1964, 1968, 1972, 1974, 1979/80 | "Consumer price index numbers", "A. All items"; PDF pages in `readings.csv` | United Nations publication, as the app's other issues |
| United Nations, _National Accounts Main Aggregates_, implicit price deflators | <https://unstats.un.org/unsd/amaapi/api/file/15> | As `un-ama` |
| IMF, _World Economic Outlook_ 9.0.0, `PCPIPCH` | Cape Verde 1980: 15.071305; Mozambique 1980: 2.000003 | As `imf-weo` |
| UN, _African Statistical Yearbook_ 1981–82 | Angola, table 39 (PDF p. 48 of part 4): Luanda, 1965 = 100; 1971 printed "41" (read as 141), 1972 152, 1973 172 | Not used |

**For other tasks:** the UN serves every _Statistical Yearbook_ from issue 1 (1948) to at least issue 35 at
`https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB<n>.pdf`. Issue 13 is 1961, 17 is 1965, 32 is 1981. Tested: 14–35.

## Checks

- [data/derive.py](data/derive.py) chains the figures and compares 183 yearly changes printed in more than one place. The largest
  difference is 3.4% (Cape Verde 1970, revised in later editions; the last revision is used).
- Where the Portuguese and UN series meet, they agree: 1948 against 1953 is 108, 93 and 102 per cent for Praia, Lourenço Marques and Luanda
  in both.
- **Change of series in Mozambique, 1957:** joined at 1958. The 1962 yearbook carries the old series on to 1961, which gives the same
  level within 4%.
- **Cape Verde before 1946:** the 1950–51 edition has another index for Praia on 1914 = 100, which falls in 1944 where this one
  rises. The 1953 edition replaced it; 1940 is only in the old one, so it is left out.

## Joining Cape Verde to today

The IMF's series starts in 1980 and gives that year's rise as 15.07%, so only 1978–79 is missing. The UN's price deflator for the
whole economy rose 9.5% that year. Together, 1980 is 1.2606 times 1978 (derived). The deflator is a weak guide: from 1970 to 1978 it
rose 131% while the index rose 337%. If the index had gone on rising as in 1978 (+44%), 1980 would be about 32% higher. D.

Mozambique can't be joined this way. Its deflator rises by exactly 2.0% every year from 1970 to 1980, and the IMF has 2.0% for
1980. The measured index rose 72% between 1970 and 1976, so the 2% is an assumption, not a measurement.

## Limits

- Capitals only. To 1953: food, fuel and household goods. Praia's and Luanda's later indices leave out rent and some other groups (the
  yearbooks' footnotes).
- Official prices, with shortages in 1942–45.
- Luanda's 1962 averages fewer than 12 months (footnote).

## Searched without result

- UN yearbooks 1963–1987 for Guinea-Bissau, São Tomé and later years of Angola. Not every issue was read: 19, 21, 25, 27 and 29 weren't fetched.
- The ILO's 1982 yearbook: Maputo to 1976, nothing for Praia, Luanda, Bissau or São Tomé.
- Web searches for Praia in 1979 and Maputo in 1977–79.

## Recommendation

**Integrated 2026-12-18:** the user accepted both.

1. Add all five runs in `un-yearbooks.ts`: C to 1953, B for 1954 on, D for São Tomé across 1940–44, and C for Luanda's 1962. Each apart
   from the later series (`CPI_BREAKS`), except Cape Verde. Not run through the build.
2. Join Cape Verde at 1978–80 by the estimate above (`CPI_JOINS`), at D, so that amounts from 1939 reach today.
