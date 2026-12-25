# R-135: Clio Infra's prices from 1948 against the UN's yearbooks

**Claude Code, 2026-12-19.** The app extends many economies' prices back with Clio Infra's yearly inflation rates. [R-102](../R-102-clio-prices-audit/REPORT.md) checked them to the mid-1940s.
Nicaragua's fault ([R-115](../R-115-yearly-prices/2026-12-19-smaller-differences.md)) lay after that. This compares the later years. **The corrections below were made on 2026-12-20, by the user's decision.**

## Sources

Consumer price tables of the United Nations' _Statistical Yearbook_, read from the page images. All figures come from the International Labour Office and most are for the capital.

- **1955 issue** (`un-syb-1955`), table 155, pp. 444–449: 1929–1954, 1953 = 100.
- **14th issue** (`un-syb-14`), table 161, pp. 480–486: 1948 and 1953–1961, 1958 = 100.
- **22nd issue** (`un-syb-22`), table 177, PDF pages 565–571: 1953 and 1960–1969, 1963 = 100.
- **37th, 46th, 49th and 53rd issues:** 1981–2008, for the economies that use Clio Infra after 1970.

The indices are whole numbers, so a yearly rate worked out from them (all **derived**) can be off by about a point, more where the index is small.

## Result

About 45 economies were compared. Most agree within rounding, year by year. Eight do not, and Mauritius can be joined up.

| Economy     | Years          | App, %                                             | UN, %                                             | Price level before, app ÷ UN |
| ----------- | -------------- | -------------------------------------------------- | ------------------------------------------------- | ---------------------------- |
| Bolivia     | 1960           | 198.0                                              | 11.7                                              | 0.37                         |
| Haiti       | 1949–53        | −10.5, −11.7, −12.6, −16.5, −17.5                  | 1 over the five years                             | 2.1                          |
| Uruguay     | 1951–59        | −4.5, 15.6, 13.5, 7.1, 11.1, 9.0, 7.3, 14.5, 17.2  | 13.9, 14.6, 6.4, 12.3, 7.8, 7.2, 14.9, 17.6, 40.0 | 1.46                         |
| Iran        | 1953–54        | 21.5, 2.5                                          | 6.4, 18.1                                         | 1.01                         |
| Honduras    | 1951–59        | 4.5, 10.4, −2.3, 2.3, 6.0, 7.5, −3.1, 5.1, −0.6    | 9.9, −2.0, 2.0, 5.6, 8.4, −3.9, −2.0, 3.1, 1.0    | 0.93                         |
| Venezuela   | 1946–51        | 10.8, 10.4, 7.1, −2.7, −1.1, 6.3                   | 4.4, 9.9, 9.0, 8.2, 1.1, 7.5                      | 1.01 (with 1964)             |
| Venezuela   | 1964           | 10.5                                               | 2.0                                               | 0.92                         |
| Nigeria     | 1958–59        | −6.8, 1.8                                          | 0.0, 4.0                                          | 1.10                         |
| Ghana | 1962–63 | −0.8, 17.4 | 9.1, 4.2 | 0.98 |
| Mauritius   | 1957–60        | not joined                                         | 2.0 over the three years (99 to 101)              | –                            |

- **Bolivia.** The worst: amounts from before 1960 come out 2.7 times too high in today's money. The app's 1961–69 match the UN. The 198% is where Clio Infra's rates meet the World Bank's index (no cause found).
- **Haiti.** The UN has 99 in 1948, 101 in 1951 (fewer than 12 months), 108 in 1952 and 100 in 1953. The app has 210, 145, 121 and 100. Amounts of 1948 come out at less than half. The UN has nothing for 1949 and 1950.
- **Uruguay.** The app repeats 1950's fall in 1951 and then runs a year late to 1959 (an inference from the pattern), so the 40% of 1959 is lost. Amounts from before 1951 come out 31% too low.
- **Iran.** 1954's rise is in 1953. Only 1953's own level is wrong, 15% too high.
- **Ghana.** 1962's rise is in 1963, so 1962's own level is 11% too low. The UN's table marks a break between 1962 and 1964.
- **Venezuela.** The UN has a new index from 1962, so 1964's 2% is safe (100 to 102). To 1944 it has food only.
- **Mauritius.** The app says no source links its prices of 1946–57 to later ones. The UN's table does: 104, 103, 101, 100, 99, 100, 99, 101 and 100 for 1953–61, within three points of the app's to 1957 on the same base.

## Agreeing with the UN

**Corrected 2026-12-24 ([R-156](../../BACKLOG.md#r-156)):** the Dominican Republic, Northern Rhodesia and Mauritius have the UN's changes one year away, and Ecuador's don't follow it before 1960.

Within two points a year, or the same over the period: Algeria, Argentina, Bolivia to 1959, Burma, Ceylon, Chile, Colombia, Costa Rica, Côte d'Ivoire, Cyprus, the Dominican Republic, Ecuador, Egypt, El Salvador, Finland,
France, Ghana to 1961, Greece, Guatemala, India, Iraq, Israel, Jamaica, Kenya, Malaya, Malta, Mexico, Morocco, Mozambique, Pakistan, Panama, Paraguay, Peru, the Philippines, Poland, Rhodesia (North and South), Sierra Leone, Surinam,
Syria and Thailand. Two differ in single years and then meet again: Paraguay (1954: 28.9% and 20%) and Tunisia (up to 7% apart in 1959–61, 3% by 1962).

- **Brazil:** the app and the UN's São Paulo index differ in single years (1959: 25% and 37%) but reach the same level by 1960–69. Cities may differ; no change.
- **After 1970:** Mozambique 1996–2002, Sierra Leone 1981–89 and 1996–2005, Tunisia 1981–83, Venezuela 1981–84 and 2000–07, Zambia 1981–85 and Zimbabwe 1981–2001 match.
- **Sierra Leone 1991–92:** 103 and 66% in the app, 83 and 41% in the UN's 46th issue. Not settled.

**Not compared:** Cuba and Romania (no usable row), Brazil 1970–79, and Uganda 1981–88 (see R-115).

## Proposal (accepted and applied 2026-12-20)

Replace the years in the table with the UN's rates, tier B (D where prices more than doubled), through `CPI_RATES` in `scripts/data/sources/stale-cpi.ts`. Leave Haiti's 1949 and 1950 blank. Join Mauritius at 1957 and 1960.
Amounts before the first corrected year move by the last column.

**As applied.** The printed indices are in `CLIO_REPLACED` (`scripts/data/sources/stale-cpi.ts`), a new table, because `CPI_RATES` works only on years the World Bank covers. Venezuela's years stay at C, like the rates
around them, which rest on an assumed 0% in 1967. Mauritius is joined at C through `CPI_JOINS`. The IMF's monthly index for Bolivia, which starts in 1957, confirms the correction: its 1957 average now matches the yearly index.
