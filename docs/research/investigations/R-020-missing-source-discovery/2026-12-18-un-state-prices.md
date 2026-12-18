# R-020, R-021 · Official prices of the USSR, Bulgaria, Romania and East Germany (2026-12-18, Claude Code)

The user agreed to the proposals the same day, except East Germany, held until 1987–90 is found, and the changes are made. "The app" is the app before them. The _United Nations Statistical Yearbook_ prints the official price indices of all four, from the International Labour Office, in its table of consumer prices. They fill gaps listed as without a source.

| Economy      | Years the UN prints, joined | In the app now            | New years        | Rise over the whole run     |
| ------------ | --------------------------- | ------------------------- | ---------------- | --------------------------- |
| USSR         | 1953–89                     | to 1923, and from 1989    | 1953–88 (36)     | 9%                          |
| Bulgaria     | 1953–82                     | to 1947, and from 1980    | 1953–79 (27)     | 3%: a 24% fall to 1959, then a rise |
| Romania      | 1961–81                     | to 1947, and from 1970    | 1961–69 (9)      | 17%                         |
| East Germany | 1955–86                     | none                      | 1955–86 (32)     | −8%                         |

The series, year by year with the printed figure, issue and PDF page: [data/un-state-retail-prices.csv](data/un-state-retail-prices.csv). All rows were read from the page images. The joins between bases are **derived**.
Issues used: 14, 20, 22, 23, 26, 31, 33, 35 and 37, at `https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB<issue>.pdf`.

## Checks

- **Bulgaria:** R-020 had read 1948–79 off the chart in a study of 2023. From 1953 to 1979 the two agree within 1%, except 1968 (3%), 1969 (2%) and 1979 (4%). So the chart is needed only for 1948–52.
- **Romania:** for 1971–81 the yearly changes match the app's (Clio Infra) to rounding, so the new years join at 1970 without a step.
- **USSR:** 1989, where the IMF's figures begin, is in the UN's run (112, 1980 = 100; issue 37, PDF p. 354). So the join needs no estimate. Issue 37 includes Byelorussia and Ukraine in the figure.
- **East Germany:** issue 14 calls it "Germany, Eastern", from 1955. The 1990 yearbook's household index, already found in R-021, reaches 112.3 in 1989 where the official list prices stay at about 100. The UN's run is the list prices.

## What they measure

They are the prices set by the state. Issue 14 (PDF p. 485, note 9) says of the USSR: "Index of State retail prices". They leave out shortages, queues, the dearer private markets, and dearer goods replacing cheap ones.
So they understate how far money lost value, by an amount the yearbooks do not give. Figures are printed as whole numbers, so a single year is good to about 1%.

## Proposed, for the user's decision

1. Add the USSR 1953–88, Bulgaria 1953–79 and Romania 1961–69 to `cpi`, at C, with the note: "Official prices set by the state. Shortages and private markets are not counted, so money lost more value than this shows."
2. Add East Germany 1955–86, at C, with the same note. The East German mark became the West German mark in July 1990, so 1987–90 must also be covered before it can convert by prices to today. The UN's run stops at 1986: issue 36 (PDF p. 143) leaves 1987 and 1988 blank, and issues 37 and 38 print no index for it.
3. Leave 1948–52 in Bulgaria, 1948–60 in Romania and 1924–52 in the USSR empty, so nothing is carried across them.

Effect (**derived**, from the app's Russian prices since 1989): 100 Soviet roubles of 1970 would be about 24,000 roubles of 2025. The app has no price for Soviet years before 1989 now.
