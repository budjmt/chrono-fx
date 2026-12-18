# R-078 report: China's prices, 1941 to 1950

2026-12-17, Claude Code as a research agent. Baseline `1aac62f5`.

**Conventions.** _fabi_: the Nationalist government's yuan of 1935–48 (`X-CNU`). _CRB yuan_: the Central Reserve Bank's,
in occupied Shanghai (`X-CNN`). _GY_: gold yuan (`X-CNG`). _Old renminbi_: before 1955 (`X-CNR`), 10,000 to a
new one. _Continuous fabi_: GY figures × 3,000,000, old renminbi × 300,000,000,000, which is how the app's price series
run. **Derived** marks this report's own arithmetic, done by [data/derive.py](data/derive.py). Pages are printed pages. Every table was
read from the page image.

## Headline findings

1. **1941–47 is covered by a yearly national index.** The Nationalist statistical office's retail and wholesale
   indices are in fabi throughout. Retail, January–June 1937 = 100: 1,294 in 1941, 190,723 in 1945, 425,487 in 1946.
2. **1948 and 1949 have months, but no useful yearly figure.** National indices run to June 1948 and Shanghai's
   wholesale index to May 1949. A year's average would mostly reflect its last weeks, and 1949 spans two currencies.
3. **1950 can be joined to 1937, roughly.** For 22 goods priced in Shanghai in both years, one fabi of 1937 bought what
   about **19,100 old renminbi** bought in 1950 (derived). Four other estimates run from 15,000 to 28,000.
   That supports tier D, not better.
4. **Clio Infra's 1938–41 looks wrong.** It has prices falling 13.5% in 1938. Four other series have them rising
   20–27%.

## Sources found

| Key | Source | Licence | Shippable | URL |
| --- | --- | --- | --- | --- |
| HB | _China Handbook 1950_ (New York: Rockport Press, 1950), ch. 18, pp. 439–449; currency, pp. 472–473 | Public domain according to HathiTrust, as the Internet Archive's record states | Yes | https://archive.org/details/chinahandbook19500chin |
| SH | Shanghai Institute of Economics, Chinese Academy of Sciences, and Institute of Economics, Shanghai Academy of Social Sciences (eds), 上海解放前后物价资料汇编（1921年—1957年） [_Shanghai prices before and after liberation_] (Shanghai renmin chubanshe, 1958) | No licence statement found; offered openly by Virtual Shanghai | Figures as cited facts. Don't commit the scan | https://www.virtualshanghai.net/Texts/E-Library?ID=1574 |
| LN | League of Nations, _Statistical Year-Book 1942/44_, table 94, p. 193 | As already recorded for the app's League sources | Check only | in `.cache/sources/` |
| EC | UN ECAFE, _Economic Survey of Asia and the Far East 1948_, table 56, p. 186; _1949_, pp. 100, 111–112 | United Nations; figures cited as facts | Check only | UN Digital Library |
| CH | Chou, S. H., "Prices in Communist China", _Journal of Asian Studies_ 25(4), 1966, table I-A, p. 648 | Copyright; figures cited as facts | Check only | in `.cache/books/` |
| LP | Lu Feng and Peng Kaixiang, 我国长期米价研究 (CCER working paper C2004009, 2004), pp. 31–32, 38–39 | Not stated | Method only | https://nsd.pku.edu.cn/attachments/e0f218104a1f41bba495f50835b5d4af.pdf |

**What the tables say of themselves**

- HB pp. 442–443: "Index Numbers of Wholesale Prices, 1937-47 (January-June 1937=100; Simple Geometric Average)"; the
  same for "Retail Prices". "Source: Ministry of Budgets, Accounts and Statistics". The tables don't list the cities. In the war the ministry
  could only survey unoccupied ones (an inference), so "national" means Free China until 1945.
- SH p. 124, on table four (1946–49): "基期：1937年1至6月等于1"; "简单几何平均"; 50 goods; prices taken on "5日、15日、25日". These
  are averages of three days a month.
- SH p. 123, on table two (1942–45): the index is in "当时行使通货伪中储券" (the CRB notes then in use).
- SH p. 125 on yearly averages: "1940年以后的年平均指数，因逐月上涨的幅度太大，已不能说明问题" (the monthly rises are too large for
  the yearly averages since 1940 to show anything).

## The yearly index

Annual averages. Full file: [data/annual-indices.csv](data/annual-indices.csv).

| Year | National retail (HB p. 443) | National wholesale (HB p. 442) | Shanghai wholesale, 1936 = 100 (SH p. 153) | Shanghai workers' cost of living, 1936 = 100 (SH p. 330) |
| --- | --- | --- | --- | --- |
| 1937 | 103 | 103 | 118.6 | 119.08 |
| 1938 | 130 | 131 | 142.6 | 150.62 |
| 1939 | 213 | 220 | 232.0 | 197.52 |
| 1940 | 503 | 513 | 505.7 | 428.35 |
| 1941 | 1,294 | 1,296 | 1,099.3 | 826.84 |
| 1942 | 4,027 | 3,900 | 3,452.6 CRB | 1,993.56 CRB |
| 1943 | 14,041 | 12,541 | 14,361.8 CRB | 7,225.65 CRB |
| 1944 | 48,781 | 43,197 | 100,739.4 CRB | 47,750.45 CRB |
| 1945 | 190,723 | 163,160 | two partial averages | mixes CRB and fabi |
| 1946 | 425,487 | 378,539 | 519,900 | 406,476.68 |
| 1947 | 3,786,835 (derived) | 3,606,274 (derived) | 4,025,000 | 3,015,669.48 |

- The national columns are fabi in every year. The 1947 figures are the means of the twelve printed months.
- **Shanghai 1942–45 is in CRB yuan** and must not be chained to the fabi columns. One CRB yuan was exchanged for 1/200
  fabi in 1945. The app's `CN-CC` covers it.

## 1948 and 1949 by month

Files: [national](data/national-monthly-1947-48.csv), [Shanghai](data/shanghai-wholesale-monthly.csv),
[joined](data/proposed-months-1947-49.csv). Shanghai wholesale, January–June 1937 = 1 (SH pp. 173–174):

| Month | As printed | Currency | Continuous fabi (derived) |
| --- | --- | --- | --- |
| 1948-06 | 1,078,100 | fabi | 1,078,100 |
| 1948-08 | 5,645,700 | fabi | 5,645,700 |
| 1948-09 | 2.3933 | GY | 7,179,900 |
| 1948-12 | 39.7940 | GY | 119,382,000 |
| 1949-03 | 5,128.70 | GY | 1.539 × 10^10 |
| 1949-04 | 142,100 | GY | 4.263 × 10^11 |
| 1949-05 | 12,122,000 | GY | 3.637 × 10^13 |

November and December make up 87% of the sum of 1948's months (derived), so the year's average says little about the year.

## The currency changes

| Change | Rate | Evidence | Treatment |
| --- | --- | --- | --- |
| Fabi to gold yuan, 1948-08-19 | 3,000,000 to 1 | EC 1948, table 56's note links the new series to the old by multiplying by 3,000,000 | Multiply GY index by 3,000,000. The lineage already does the amounts |
| Gold yuan to renminbi, Shanghai, to 1949-06-05 | 100,000 to 1 | SH p. 358: "按每10万伪金圆券折换人民币1元的比率，进行收兑，收兑期限至6月5日截止"; EC 1949 p. 100: "at the rate of G.Y. 100,000 to P.B.N. 1 Yuan" | Multiply by a further 100,000. Other cities had other rates (LP: Tianjin 6, Beiping 10), because the gold yuan was worth more when they changed |
| Gold yuan to silver yuan, 1949-07-02 | 500,000,000 to 1 | HB p. 472: "at the rate of GY$500,000,000 to one Silver Yuan" | Left out of the chain: it circulated in the remaining Nationalist area, and no price index in it was found |
| Old to new renminbi, 1955 | 10,000 to 1 | SH pp. 357–358 and the tables from p. 470, which are in "新人民币元" | Already in the app |

## The join at 1941

| 1937 = 1 | 1938 | 1939 | 1940 | 1941 |
| --- | --- | --- | --- | --- |
| App now (Clio Infra) | 0.865 | 1.755 | 3.110 | 9.677 |
| National retail | 1.262 | 2.068 | 4.883 | 12.563 |
| National wholesale | 1.272 | 2.136 | 4.981 | 12.583 |
| Shanghai wholesale | 1.202 | 1.956 | 4.264 | 9.269 |
| Shanghai cost of living | 1.265 | 1.659 | 3.597 | 6.944 |

Clio's 1941 lies within the others' range, but its 1938 does not. The League's year-book agrees with the others
(Shanghai wholesale, 1929 = 100: 123.5 in 1937, 147 in 1938). Joining at **1937**, and using the national retail index
from 1938, avoids Clio's doubtful years. Joining at 1941 keeps them.

## The join at 1950

No index spans May and June 1949. In Shanghai the old index stops in May and the new one starts in June at 100
(SH p. 448). Two separate routes cross the gap.

**Route 1, used: the same goods in 1937 and 1950.** SH prints yearly average wholesale prices in fabi for 1925–41 and
renminbi prices from June 1949. Twenty-two goods match, after converting units
([data/matched-goods-1937-1941-1950.csv](data/matched-goods-1937-1941-1950.csv)). Old renminbi in 1950 per fabi in 1937 (derived):

- geometric mean **19,136**; median 18,320; middle half 16,140–22,500; all goods 11,600–43,600;
- rice 18,900; six foods 20,200; nine consumer goods 19,800.

In continuous fabi, prices in 1950 were 19,136 × 3,000,000 × 100,000 = **5.74 × 10^15** times those of 1937.

**Route 2, a check: through May and June 1949.** May's index is 121.22 in old renminbi (12,122,000 ÷ 100,000). Sixteen
goods rose 10.4 times from May to June (geometric mean; middle half 7.0–15.1;
[data/link-may-june-1949.csv](data/link-may-june-1949.csv)). June to 1950 was 21.79 times (SH p. 448).

| Estimate of 1950 over 1937, old renminbi per fabi (all derived) | Value |
| --- | --- |
| Route 1, 22 goods | 19,100 |
| Route 2, wholesale index | 27,600 (18,400–40,000) |
| Route 2, cost of living from June 1949 (× 16.76, SH p. 461) | 21,200 |
| Dollar rates and US prices, from the app (35,933.3 ÷ 3.37764 × 11.0369 ÷ 6.59618) | 17,800 |
| June 1949 implied by route 1 (878), times the cost-of-living rise | 14,700 |

Lu and Peng (pp. 38–39) also cross June 1949 with a few goods' prices. Their figures are only in charts, read
here as roughly 26,000–36,000, so they are no more than a loose check.

**From 1941 directly**, the same 22 goods give 1,950 (middle half 1,250–2,960), and the national index with route 1
gives 1,523. Goods moved very unevenly in 1941, so 1937 is the better base.

## Tier

- **1938–39:** C. A national office's index in a public-domain handbook, but only for unoccupied cities, and the
  same tier as Clio Infra's figures there.
- **1940–47:** D, automatically (spec §6.4): prices more than doubled each year.
- **Months of 1947–49:** D, for the same reason; Shanghai only, wholesale only, from July 1948.
- **Join at 1950:** D. It is an estimate from Shanghai wholesale prices applied to national consumer prices. A result
  could be out by about half either way.

## Comparison with the app and quantitative impact

A trial on an in-memory copy of `history.json`, using the app's own `convert` (nothing written):

| 100 units | Now | Proposed |
| --- | --- | --- |
| Fabi 1937 → old renminbi 1950, by Chinese prices | refused: no price index | 1,913,592, D |
| Fabi 1941 → old renminbi 1950, by Chinese prices | refused | 152,318, D |
| Fabi 1937 → fabi 1947 | refused | 3,676,542, D |
| Fabi 1937 → fabi 1941 | 967.7, D | 1,256.3, D |
| Fabi 1937 → CNY 2020 | refused | 1,901, D |
| Fabi 1913 → CNY 2020 | refused | 4,154, D |
| Fabi 1937 → old renminbi 1950, through US prices | 1,780,075, C | unchanged |

Coverage added: six years (1942–47) and 29 months (January 1947 – May 1949). Conversions starting before 1942 and ending
in 1950 or later start to work. Results within 1857–1937, and from 1950 on, don't change.

## Cross-checks done

- SH table four × 100 against HB's Shanghai wholesale index: 10,063,000 for December 1947 and 107,810,000 for June 1948
  in both. Some months of 1946 differ (February: 213,600 against 273,550).
- Shanghai against national wholesale, January–June 1948: 0.95 to 1.06. So Shanghai can carry on the national series.
- EC table 56, all China, 1937 = 1: 4.05 million in September 1948 and 86.4 million in December, against Shanghai's
  7.18 and 119.4 million. Shanghai is higher by 77% and 38%. The months after August 1948 carry that uncertainty.
- LN: Chongqing wholesale by another institute is higher than HB's, e.g. 7,776 in December 1942 against HB's 1942
  average of 4,408.
- SH's 1950 average, 2,179.47, over its 1949 average, 529.05, is 411.96, Chou's figure exactly. Both averages were recomputed
  from the months; 1949's covers July–December and leaves out June.
- Each matched good's 1950 price over its June 1949 price agrees with SH's printed price relative to 0.3%.

## Problems found in sources

- SH p. 324 says the authorities interfered with the cost-of-living index: "便对编制生活费指数的方法和内容，进一步加以干涉". SH is
  itself a partisan source on this, but the index is used here only as a check.
- Price ceilings held from 19 August to 1 November 1948 (HB p. 472 describes goods disappearing from the market), so
  the index for September and October 1948 understates what people paid.
- Goods in route 1 change brand or grade between the two tables. The CSV notes each case.
- Web pages rejected: one gives a September 1948 figure that fits no index; others label a 1937 = 100 index as 1937 = 1.

## Unverified leads

- Chou (1963), Chang (1958), and Young, _China's Wartime Finance and Inflation_ (1965): lending-only, not opened.
- Lu and Peng's figures behind their charts, which the authors may hold.

## Gaps and searches without result

- No index for all China after June 1948 except ECAFE's quarterly figures; none in silver yuan; none spanning May–June 1949.
- The ministry's list of cities and goods was not found in HB.
- SH's reuse terms were not found on Virtual Shanghai. Asking the site, or the Shanghai Academy of Social Sciences,
  would settle it.
