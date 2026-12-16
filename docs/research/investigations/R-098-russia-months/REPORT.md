# R-098: report

## What was missing

R-096 found no monthly prices for February–June 1922 and no rates before December 1922 except a few points, so
the roubles of 1922 and 1923 got yearly means only. The app makes monthly figures only inside an episode, which
needs monthly prices; and Russia (`RU`) has no yearly prices from 1911 to 1988 (Clio Infra's run ends in 1910).

## Found

- **Arnold (1937), Table 19** (pp. 128–129, "Issue, Increase, and Purchasing Power of Treasury Notes (or
  Sovznaks, or Soviet Rubles), 1921–22"): the "All-Union Index of the Department of Labor Statistics on the first
  of the month, 1913 = 1" for every month of 1921 and 1922 and January 1923. Its 1921 months are Table 15's to the
  figure, which checks the reading.
- **Arnold, Table 27** (pp. 186–187, "Soviet Notes or Rubles in 1923–24"): the same index for every month of 1923
  and January–March 1924 (21,242,000 on 1 January 1923; 61,920,000,000 on 1 March 1924).
- With R-096's Table 15 (1918 – January 1922) and Table 9 (1914–17, retail prices), one index on 1913 = 1 runs
  from 1914 to March 1924 with no month missing from January 1918. The new figures are in
  [data/labour-index.csv](data/labour-index.csv).
- **Yurovsky (1925), pp. 82–83**: the purchasing power of the gold ten-rouble coin in Moscow "in January … in
  April … in July … in October … and in December" 1922. With Table 19's index for the first of those months it
  gives the paper price of a gold rouble (derived):

| 1922     | Index (1913 = 1) | Coin's purchasing power (pre-war roubles for 10) | Paper roubles per gold rouble | Other figures                                          |
| -------- | ---------------- | ------------------------------------------------ | ----------------------------- | ------------------------------------------------------ |
| January  | 288,000          | 4.41                                             | 127,000                       |                                                        |
| April    | 2,524,000        | 6.11                                             | 1,542,000                     |                                                        |
| July     | 5,795,000        | 3.69                                             | 2,138,000                     | 1 August, Gosplan's ratio: 2,370,000                   |
| October  | 7,342,000        | 7.91                                             | 5,808,000                     | 1 October, Gosplan's ratio: 5,020,000                  |
| December | 16,440,000       | 8.70                                             | 14,303,000                    | 1 December, Table 26: 11.0 million official, 13.3 free |

Yurovsky's coin runs near the free market: within 16% of Gosplan's figure in October and 8% of the free rate in
December.

## Yearly means of the index (derived)

The first-of-month figures, log-linear by day, averaged over each year (1913 = 1):

| 1918 | 1919 | 1920  | 1921   | 1922      | 1923        |
| ---- | ---- | ----- | ------ | --------- | ----------- |
| 78.4 | 772  | 7,657 | 73,559 | 6,364,671 | 610,232,719 |

A check against R-096's rates: in 1923 the official dollar averaged 794 million paper roubles; the dollar's gold
par times Russia's index over American prices (about 1.5 times 1913) gives about 790 million. In 1918–21 the gold
rate is well below that, as Arnold says ("much smaller than in terms of all other commodities").

## 1922's yearly rate, revised

Adding April and July to R-096's points (1 January; Gosplan for 1 August, September and October; Table 26 from 1
December) raises 1922's mean from 6.71 million paper roubles to the dollar to 7.37 million (derived; still D).

## Not found

- An index for 1911–1913 to join this one to Clio Infra's, which ends in 1910 (1910 = 100). 1913 is the base, so
  only the two years between are missing.
- Monthly rates for 1918–1921: Table 14 is by half-year only.

## Later (2026-12-16): the Ministry of Commerce's index

US Bureau of Labor Statistics Bulletin 284 (Mitchell, 1921; public domain, FRASER), Table 88, p. 328, read from the
page image: the Ministry of Commerce and Industry's wholesale index, 66 commodities, 1890–1899 = 100, gives 127.8
(1909), 128.9 (1910), 130.9 (1911) and 139.1 (1912), "compiled from the 1912 report"; Bulletin 173 (1915), p. 309,
has the same table. No 1913, and from 1909 to 1910 it rises 0.9% where Clio Infra's index falls 11.7%, so it
can't join 1910 to 1913. The question is now [R-099](../../BACKLOG.md#r-099).

