# R-174: currency-years that still have no dollar rate (working notes, 2027-01-02)

Found by asking the app's own converter for every national currency and year since 1793. What was filled is in
m0-data-sources.md, for [1 January](../../m0-data-sources.md#years-the-converter-had-no-rate-for-2027-01-01-r-174) and
[2 January](../../m0-data-sources.md#single-years-and-short-lived-money-2027-01-02-r-174).

## Money that had a use, by what is known

| Money | Years | What is known |
| --- | --- | --- |
| `X-MUL` | 1779, 1792 and nearby | no figure |

The hyperinflations are not gaps. `X-HUP` 1945–46, `X-HUT` 1946, `ZWR` and `X-ZWN` 2008 and `X-PLM` 1923 have a rate for each
month in `monthly.json`; a yearly average would mean little.

`X-XTR` has no rate for 1920–22, when Georgia, Armenia and Azerbaijan had money of their own.

## Goods, shells and metal used as money

`X-CLT`, `X-ETS`, `X-NGK`, `X-SNG`, `X-TDT`, `X-UGC`, `X-USM`, `X-USY`, `X-XDF` and `X-XKS`. They have values only in the years a
source gives one, or between two such years (`X-SNG`, `X-UGC`). From 1800 on, `X-AFR`, `X-IDM`, `X-INW`, `X-KRJ`, `X-MAF`, `X-MLC`, `X-MXC`, `X-NGC`, `X-USL` and `X-XTB` were filled on 2 January 2027
([notes](../../m0-data-sources.md#the-yang-the-kabul-rupee-and-others-18001900-2027-01-02-r-174)). Weakest: the yang in 1800–38 and 1869–83.

`X-PLE`, the Łódź ghetto's mark, has 1940 and 1942 only. No rate is known for 1941 or 1943–44.

## Left empty on purpose

- `BGO` 1879–80: no money of the Congo had been struck.

## Before 1793

Asked in the same way on 2 January 2027: 118 currencies have a year before 1793 with no value in silver. Most are goods, or coins
whose standard is known only in the years a source gives. What was filled that day is in m0-data-sources.md. These were looked at
and stay open:

| Money | Years | What is known, and what is needed |
| --- | --- | --- |
| `X-PLO` | 1602–1697 | The grosz fell from 0.66 g to 0.11 g of silver. The Allen–Unger table's "Krakow Gold" runs 7 to 15 over these years and reads like the price of gold in silver, not a weight of the grosz. Allen's Gdańsk workbook is in silver already. Needed: the ducat's or thaler's price in grosz by year (Tomaszewski 1934, Hoszowski 1928) |
| `X-IRT` | 1501–51, 1553–1628 | Poole calls the earliest Safavid silver "as yet an enigma" |
| `X-XLT`, `X-XLP` | 1203–53 | No source read gives the weight of Philip II's deniers |
| `X-ITG`, `X-ITM`, `X-ITP` | 1139–1249 | Malanima's table of the lire starts in 1252 |
| `X-DET` | 1757–63 | The war's debased thalers; no dated table of their silver found |
| `X-IEO` | 1467–70, 1544–60, 1601–06 | Light or base coins; Simon gives no rate for them |
| `X-ESM`, `X-XVL`, `X-ESB`, `X-ESY`, `X-ESV`, `X-DKM`, `X-CHZ`, `X-PTI`, `X-NJC` | various | Not yet searched |

Siam's tical about 1690 and the Portuguese real of 1511–15 are R-196 and R-195.
