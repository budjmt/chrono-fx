# Copper mon and rice in medieval Japan

2026-12-22 · R-150 · Research handoff

Keep the [Kyoto prices](data/kyoto.csv) in mon per shō for the selected windows
1261–1360 and 1411–1420. A year selects a twenty-year estimate. Neither window
has a verified conversion to silver here. Leave the gap between them open in this pilot.

[Kyoto study, Table 3, PDF p. 13](https://ahes.ier.hit-u.ac.jp/ahec_beijing/papers/may20_no19.pdf#page=13)
records carpenter pay including “1309 100 mon copper coins Kairyuoji Nara” and
“1419 100 mon copper coins Katorisha Chiba”. Both rows checked against the page.
These are two examples of the denomination, tier C, with no assumption about hours.
The [Table 2 transcription and mass convention](GAPS.md#rice) supply the denominator.

| Pay record | Kyoto reference period | mon per shō | Illustrative kg for 100 mon |
| --- | --- | ---: | ---: |
| Nara, 1309 | 1300–1319 | 12.0 | 8.115 |
| Chiba, 1419 | 1400–1419 | 10.2 | 9.547 |

**Derived** kg = quoted mon × 0.97375 / period price. Tier E for this comparison.
Show the Kyoto location and period beside each result. Neither measures purchasing
power in the worker's own market. These rows share a publication with the prices.

## Why the conversion stops here

The [Bank of Japan Currency Museum, FAQ A3](https://www.imes.boj.or.jp/cm/english/FAQs/FAQcurrency/index.html)
gives “1 ryo of gold equaled 60 monme of silver or 4,000 mon of copper” for the
eighteenth century and describes fluctuations.
[Shiga University, museum note](https://www.econ.shiga-u.ac.jp/shiryo/10/1/3/1/11.html)
dates the official convention to “元禄一三年（１７００）”. Reject this as a medieval rate.
[Iriki document 49, note 9](https://www.hi.u-tokyo.ac.jp/IRIKI/ETXT/eng_text49.html)
discusses weights. A silver monme cannot stand in for a copper mon.

In [ancient.ts](../../../../scripts/data/sources/ancient.ts#L2387) leave X-JPC unchanged.
1309 precedes its 1336 start. Even in 1419 a matching date supplies no exchange rate.
Accept a future bridge only with a contemporary local quotation identifying both
coin standard and counter-unit. Retain the academic tables for research pending
reuse review. Link to the institutional notes. [Offline checks](data/priority.py).

## Later silver comparison, 1522–1566

[Bank of Japan IMES workshop record, printed p. 7](https://www.imes.boj.or.jp/research/papers/japanese/kk15-3-1.pdf#page=7),
left column on the copper trade, page image checked. The row headed
“嘉靖期（1522～66）” compares copper quotations for one silver liang.
“日本相場は250文” gives 250 mon in Japan. The 700–800 figure on the same
line belongs to China. **Derived** 100 / 250 = 0.4 of the quoted silver
unit for 100 mon at the Japanese comparison rate. Tier D, period context only.

This is later than either selected Kyoto window. The source does not pin
the comparison to Kyoto, a particular year, a specific silver fineness or
a local weight in grams. Do not substitute a Japanese gold ryō, map to
bullion or extend the figure backwards. No open reuse terms verified.

## Secondary scale check for the Osaka column

[Bank of Japan IMES, 近世・近代日本貨幣史の基礎的研究, PDF p. 31, note 111](https://www.imes.boj.or.jp/cm/research/kinken/mod/cm_201703kinsei.pdf#page=31)
describes the movement in silver monme per kanmon, “元文3年(1738)には21匁”
and “安永8年(1779)には9匁台”. The [table transcription](data/cash-markets.csv)
has 21.70 and 9.99 in the Osaka B column. These agree in scale. The
discussion draws on earlier scholarship and is no independent check
of the underlying accounts. Leave the decimals as transcribed. There is
no new annual price for 1734 or 1735. Terms unverified, cite only.

## Edo index reconciliation

2026-12-23. [Table 2, printed p. 6](https://da.lib.kobe-u.ac.jp/da/kernel/00172002/00172002.pdf#page=7)
labels the basis “1810～14年＝100”. Transcribed the Edo cash column
“銭相場” in [tenths of an index point](data/edo-index.csv). A dash means
absent. Only the year sequence from 1736 is continuous. The 1733 observation
stands alone. Page image checked. Same underlying source as Table 1. This
checks internal consistency, not independent confirmation.

**Derived** the mean of 6,855, 6,860, 6,927, 6,610 and 6,738 is 6,798 mon
per ryō. Recalculate 100 × E in mon / 6,798 and compare within 0.05 index
points. Of 129 Edo values 128 match. Both E/C outliers match the index.

| Year | Printed E in mon | Printed E/C | Derived E/C | Printed index | Derived index |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1759 | 4,400 | 1.052 | 1.062 | 64.7 | 64.7 |
| 1761 | 4,143 | 0.996 | 0.996 | 64.9 | 60.9 |
| 1805 | 6,710 | 0.923 | 1.027 | 98.7 | 98.7 |

Rechecked 1761 on enlarged images of both pages. Retain the explicit
Table 1 level in each case. Tier D with a mandatory warning when one
derived column disagrees. In a view requiring agreement drop all three.
Do not overwrite either printed check or create a new value from the
disagreeing column. The [selection](data/mon-selection.csv) includes the
warning and the [script](data/mon-markets.py) asserts both sets of conflicts.
Earlier Osaka exclusions stand. No new use rights inferred.

## Osaka diary cross-check, 2026-12-23

The [Kobe University and Mitsui Bunko 近世経済データベース](https://www.rieb.kobe-u.ac.jp/project/kinsei-db/database_excel.html),
2018-03-01 edition, 相場帳 rows 3–24200, supplies daily observations.
[Series descriptions](https://www.rieb.kobe-u.ac.jp/project/kinsei-db/about.html)
distinguish “銭１貫文につき” from “米一石につき”. The rice spot close
at Dōjima and cash close at Kitahama need not be synchronous.
[Use conditions](https://www.rieb.kobe-u.ac.jp/project/kinsei-db/terms.html)
prohibit data modification and transfer. No workbook contents exported.
Use for internal comparison only. Credit the database and arrange the
required notification before publishing findings. No contact made.

[Read-only check](data/diary.py). **Derived** group by year label B from
1787 through 1867. Use H–I for gold through 1858 only, before the quoted
instrument changes in 1859. Use K–L for cash. Exclude memo flags J or M
respectively. Use the mean of available range endpoints or the lone low.
Require positive ordered quotes. For rice require a positive N and a simple
O grade label ending in 米. This yields 14,036 same-row cash and rice
comparisons across 62 years. No missing dates imputed. Differing grades,
sessions, calendars and remarks in P remain potential confounders.

For 53 gold years with at least 100 eligible diary rows and both annual
comparators, **derived** median of |annual / median daily − 1| × 100 is
0.286% for the Kobe paper's A versus 2.266% for the ratio of the regional
rice columns. Prefer A for a historical reference over the implied ratio.
The sources may ultimately share records. These medians cannot settle
individual discrepancies.

For 1824 and 1843–1849, **derived** all eight annual cash entries in
the printed paper's B lie inside the eligible range and within 5% of the
respective diary median. The 5% sensitivity threshold is an analyst choice.
The inconsistent column C combines A and B. It is unnecessary for
silver-to-cash comparisons. [Supplementary scenarios](../R-143-agricultural-accounts/data/cash-retest.csv)
use the paper's B and the two existing price tables alone. **Derived**
mon per koku = 1,000 × silver price / B. This permits 109 + 8 = 117
market and 35 + 8 = 43 glutinous scenarios if flagged cases are requested.
Keep the previously checked subset as default. No new gold conversions.
1781 predates the diary series and stays excluded.

## Medieval gold accounts

[Ritsumeikan, 立命館文學 629, printed pp. 366–367](https://www.ritsumei.ac.jp/acd/cg/lt/rb/629/629PDF/inoue.pdf#page=10),
both page images checked. [Two entries](data/early-gold.csv). Tier D
for a quoted account and E for any comparison across weights.

* The 1232 春日御供注文, cited as 鎌倉遺文 4334, gives “金一両は六三〇文”.
  Retain 630 mon for the particular gold unit in this offering account.
  The paper discusses whether this was a convenient cash substitute.
  A competing estimate on the same page uses a large ryō and different
  evidence. No verified weight or general market rate follows.
* The 1298 永仁御即位用途記 gives “砂金一両三〇〇疋〈三貫文〉” across
  the page turn. Retain the author's account gloss of 300 hiki as
  3 kanmon for the gold dust. **Derived** 300 / 3 = 100 hiki per
  kanmon in this interpretation. This is inside the Kyoto price window,
  but the study discusses disputed weights. Do not price the 1280–1299
  rice block from this single entry or equate the two ryō.

The second search for independent texts of these records and a matching
1411–1420 quotation returned this same discussion and broader period
generalisations. No original register image verified. Keep both records
as dated account examples. No silver, bullion or modern FX path. Check
rights before reuse.
