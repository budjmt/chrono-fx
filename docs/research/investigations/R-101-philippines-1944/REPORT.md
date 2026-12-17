# R-101: report

## The question

The peso's prices (`cpi.PH`) come from Clio Infra's yearly inflation rates for 1938–1956 (chained back from the BIS
index). In 1942–1945 the Philippines had two moneys: the Philippine peso (`PHP`), hoarded, and the Japanese
military peso (`X-PHJ`, economy `PH-OCC`, R-095), in which prices were quoted. Which of the two do Clio's figures
measure?

## Found

Clio's file gives no source by country (its only Philippine string is the country's name), so the answer comes
from comparing the figures. Manila's index in military notes is the _Bulletin_'s; the index in genuine pesos is
**derived**: each month's index divided by that month's Ballantyne scale (military pesos per Philippine peso).
Yearly figures are means of the months; all on 1941 = 100.

| Year | Manila, military notes | Manila, genuine pesos (derived) | Clio Infra (1941 = 100) |
| ---- | ---------------------- | ------------------------------- | ----------------------- |
| 1942 | 161.1                  | 161.1                           | 160.8                   |
| 1943 | 414.3                  | 261.5                           | 388.6                   |
| 1944 | 14,873                 | 432.6                           | 520.1                   |
| 1945 | 87,319 (January)       | 727.7 (January)                 | 696.2                   |
| 1946 |                        |                                 | 522.2                   |

- **1942:** Clio is Manila's index to within 0.2%. The Ballantyne scale is 1 throughout, so both readings agree.
- **1943:** Clio (388.6) is close to the index in notes (414.3, 6% higher) and far from the one in genuine pesos
  (261.5).
- **1944–1945:** Clio (520, 696) is of the order of the index in genuine pesos (433; 728 in January 1945), not
  the one in notes (14,873). The UN's figure for 1944 (150,751 on 1937 = 100, R-101's brief) is in notes.

So Clio's series is in military notes in 1942–1943 and in something near genuine pesos from 1944: a mixture, as
the brief suspected. Its 1946 (5.2 times 1941) and later years are in pesos, and are not in question.

## What it changes

`PHP` is a real currency in these years, and `X-PHJ` already carries the notes' prices in its own economy. A peso of
1943 converted to today goes through `cpi.PH` for 1943, which is now the notes' level: it undervalues the peso.
The two routes from a military peso (inflate within `PH-OCC`, then convert; or convert at the Ballantyne scale,
then inflate the peso) disagree for the same reason.

## Proposal (for the user)

Replace `cpi.PH` for 1943 and 1944 with Manila's index in genuine pesos, chained to Clio's 1941 (0.296984):
0.776675 for 1943 and 1.284766 for 1944, tier D (derived from two sources; the Ballantyne scale is a legal scale
made after the war, not a market series). Keep Clio for 1942 (the same figure) and 1945 (near January's 728, and
the year's rest is after liberation, when the notes were void). Effect: a peso of 1943 is worth 49% more in
today's pesos, one of 1944 20% more; other years are unchanged, because each year's level is its own.

The alternative is to leave Clio as it is, with a note on 1943 saying the figure is in military notes.

## Not done

Hartendorp (1958) and the Central Bank's later series were not read for a price index in genuine pesos; this
report uses only what the app already cites. [data/manila-genuine-peso.csv](data/manila-genuine-peso.csv) has the
months.
