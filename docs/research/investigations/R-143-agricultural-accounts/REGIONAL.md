# Rice koku by region, 1600–1867

2026-12-23 · [Reference selection](data/koku-reference.csv) · [Local records](data/regional.csv) · [Osaka comparisons](data/market-comparisons.csv)

## One selection and the local alternatives

For a comparison in silver monme per quoted rice koku, select early
Osaka in 1600–1650, the Hiroshima merchant in 1651–1700, then Osaka
market in 1701–1867. These choices favour long runs in one denomination
and avoid the official valuations. Show each change of place and basis.
**Derived** 49 + 50 + 167 = 266 populated years. Retain 1604 and 1606 as
missing. The [compiled kilogram series](../R-150-comparable-measures/data/japan-rice.csv)
marks both as imputed. Tier D for the reference. Do not use a quantity of
rice to guarantee a stipend, fiscal yield, constant grade or cash value.

[Early Osaka workbook](https://gpih.ucdavis.edu/files/Osaka_1600-1650.xls),
starches B4:B58, “Rice”, “per koku”, “momme de plata”. B8 is 9.41.
The sheet gives 180.391 litres. The file matches the earlier
[R-038 copy](../R-038-japanese-ryo/VERIFICATION.md) byte for byte.
Keep its metal assumptions outside this calculation. The year 1600
precedes the catalogue candidate and remains local only.

[Regional workbook](https://gpih.ucdavis.edu/files/Japan_rice_P_1620-1867.xls),
koku of rice A5:O256, “Price in Monme (silver currency)” and “Price in Ryo
(gold currency)”. The source tab cites Appendix Table 1, pp. 460–465.
It describes the market and accounting distinctions in rows 11–38.
For every CSV year y the corresponding workbook row is **derived**
y − 1,611 here or y − 1,592 on starches. Column letters are in the CSV
header. Preserve blanks. These are printed year labels. All periods and
counts below are **derived** from non-empty cells. Use factual data for
review and confirm redistribution terms before implementation.

| Column | Region and basis | Dates | Count |
| --- | --- | --- | ---: |
| B | Osaka, Dōjima market, Higo rice | 1701–1867 | 167 |
| C | Ōtsu town, Ōmi market | 1739–1867 | 129 |
| D | Southern Banshū, rural market | 1701–1867 | 167 |
| E | Fukuchiyama domain | 1696–1867 | 172 |
| F | Hiroshima merchant | 1620–1858 | 239 |
| G | Bōchō, Chōshū records | 1704–1867 | 164 |
| H | Saga domain | 1696 and 1702–1861 | 161 |
| I | Kumamoto domain | 1688–1867 | 180 |
| J | Edo and environs, shogunate | 1652–1863 | 212 |
| K | Osaka B converted into gold | 1717–1863 | 147 |
| L | Nagoya domain | 1645–1867 | 223 |
| M | Ina, Shinshū | 1691–1863 | 173 |
| N | Aizu domain | 1643–1857 and 1860–1863 | 219 |
| O | Shōnai, Dewa | 1697–1862 | 166 |

B–I are monme, J–O ryō. Count 2,568 populated cells including early Osaka
and 147 converted duplicates. Do not count K as independent. Treat the
government series as administrative comparisons only. The source warns
that annual variation may be suppressed. Do not splice them into market
prices or combine the glutinous [Kyoto rice koku](REPORT.md#osaka)
with these regional entries. All 167 Osaka B observations match the
[previous extract](../R-150-comparable-measures/data/osaka-check.csv).

## Independent checks and cash scenarios

The regional workbook, Sources and notes rows 23–26, explicitly describes
“gold-silver ratios at the Osaka market”. **Derived** B/K yields an implied
monme per ryō in 1717–1863. Do not substitute the generic 60 in the heading.
Compare with [Kobe Table 1, column A](../R-150-comparable-measures/USAGE.md#annual-japanese-market-evidence).
Under an assumed half-step of 0.05 monme and 0.005 ryō, compare that
printed rate to [(B − 0.05)/(K + 0.005), (B + 0.05)/(K − 0.005)].
**Derived** 19 inside and 94 outside among 113 paired years. This only
tests rounding of B and K. Aggregation or timing may differ. No choice
between them for FX. In 1818, 52.4 / 0.79 ≈ 66.33 against 62.65.

Separately, **derived** 1,000 × B / Kobe column B gives mon per koku
if the silver basis agrees. Keep 109 scenarios from 118 observations
after withholding 1781, 1824 and 1843–1849 as in the earlier glutinous
test. Missing cash remains blank. This uses neither the converted gold
series nor Edo. In 1818, 1,000 × 52.4 / 8.96 = 81,875 / 14 mon. Preserve
the fraction. Tier E, no production route. The workbook prices and cash
midpoints need not describe a simultaneous trade.

[Reproduction](data/regional.py) with xlrd and the two cached workbooks
checks the cells. Use `python3 -I data/regional.py --offline` from this
folder for arithmetic, selection and cross-file checks alone.

## Keichō candidates, 2026-12-23

[米価の変遷, printed p. 29, PDF p. 22](https://upload.wikimedia.org/wikipedia/commons/8/81/NDL944305_%E7%B1%B3%E4%BE%A1%E3%81%AE%E5%A4%89%E9%81%B7.pdf#page=22),
left page, one-koku table. Image read right to left. Keichō 9
“八・七一” and 11 “二〇・〇〇” suggest 8.71 and 20.00 silver monme
in 1604 and 1606. The latter also states 30 monme for 1.5 koku
in the eighth month. **Derived** 30 / 1.5 = 20. The former value
occurs in starches C12 under soybeans. B12 is blank. Do not shift
that cell. Check the companion scan and year alignment before adoption.

### Selected supplementary evidence

[Expanded regional selection](data/koku-extended.csv) supplies both
missing year labels, **derived** 266 + 2 = 268. Use this for the
broad regional view and preserve the original workbook selection for
a like-source view. No interpolation. These additions have uncertain
locality and could be individual transactions. No implied annual mean,
modern calendar day, bullion conversion or uniform koku mass.

The [official historical chronology, p. 2](https://chushikoku.env.go.jp/content/000287753.pdf#page=2)
pairs “慶長9年(1604年)” and “慶長11年(1606年)”.
[米価変動史, printed pp. 28–29, PDF p. 21](https://upload.wikimedia.org/wikipedia/commons/e/ef/NDL944304_%E7%B1%B3%E4%BE%A1%E5%A4%89%E5%8B%95%E5%8F%B2.pdf#page=21)
has a similar layout. On enlargement its Keichō 9 cell is **blank**.
The 8.71 reading comes only from the other edition's rice column,
which explicitly names 米相場考. This resolves the column for that
source alone. Use the rice heading on its own authority, never transfer
the bean quote. Both scans show the lot for Keichō 11. The underlying
account is shared. Tier D. Figures only, no image reuse assumed.

The same p. 29 of 米価の変遷 gives two additional direct cash valuations.
Keichō 8 (1603) reports “鐚銭 六二五〇文” per koku. **Derived** 1,000 /
0.16 = 6,250 mon, preserving the coin qualifier. Keichō 10 (1605)
reports “一六六五文”. The underlying 2,307 mon for 1.385 koku gives
**derived** 1,665.70 mon per koku. Retain the printed integer with a
rounding warning. Neither is paired with a verified same-sale silver rate.
The remarks also separate 1,000 Eiraku cash from 4,000 Kyoto cash per
gold ryō in Keichō 9. Do not fill a national FX series from that distinction.
