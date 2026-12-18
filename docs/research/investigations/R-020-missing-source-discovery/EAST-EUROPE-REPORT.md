# R-020: Hungary 1914–24, Romania 1941–70, Bulgaria 1941–80, Poland 1938–45 (research report, 2026-12-17)

For ChronoFX, task R-020 from `BACKLOG.md`. Builds on: [REPORT.md](REPORT.md) and the incoming report of 2026-12-08,
which stay as they are. Researched by: Claude Code (Claude Opus 5.5), acting as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough, E Order of magnitude). **Derived**
marks arithmetic of mine, with the formula. "Image-checked" means read from the page image, not the text layer.
Baseline: commit `1aac62f5`, data `history-b6709f643017`. Downloads: `.cache/research/R-020/ee/` (gitignored).

Figures: [data/east-europe-prices.csv](data/east-europe-prices.csv) (as printed or read),
[data/east-europe-proposed.csv](data/east-europe-proposed.csv) (derived, in the app's units), and
[data/derive-east-europe.py](data/derive-east-europe.py), which writes both and prints the results quoted here.

## Headline findings

1. **The first UN Statistical Yearbook (1948), table 138, covers three of the four gaps in part.** It gives Bulgaria
   1929–47, Bucharest 1933–47 and Warsaw 1929–48 with the war years blank, all on 1937 = 100. Image-checked.
2. **Hungary 1914–24 can be filled from Benő Gál's index for Budapest** (July 1914 = 100): year-end levels from
   1914, and monthly changes for 1922–24. Year averages are derived from them. C for 1922–24, D before.
3. **The app's Hungarian figure for 1924 is a December level, not a year's average.** Prices more than tripled
   during 1924. The derived average is 23% lower (4.576e-31 against 5.955e-31).
4. **Bulgaria 1952–59 is in the UN yearbooks.** 1948–51 and 1960–79 exist only as a chart in an open paper of 2023.
   I read it off at about ±9 points in 350–770. It agrees with the UN's figures, and gives a D bridge to 1980.
5. **In Bulgaria's 1952 reform prices went over at 25 to 1, not the 100 to 1 the app uses.** Cash was exchanged at
   100 to 1. Any index across 1952 must allow for this factor of four once.
6. **Poland's break at 1945 can be bridged.** The UN has Warsaw before and after the war on one base: 1945 was 77.5
   times 1938. 1940–44 has only scattered months, mostly of black-market prices, and stays open.
7. **Romania 1948–69 stays open.** No annual official index was found in anything I could open.

## Sources found

| Key | Source | Licence or terms | Use | URL |
| --- | --- | --- | --- | --- |
| `un-syb-1948` | United Nations, *Statistical Yearbook 1948* (1st issue), table 138 "Cost of living", printed pp. 367–369 (PDF 373–375) | United Nations publication, as the app's other UN yearbooks | Shippable on the same footing | archive.org `united-nations-statistical-yearbook_1948_1` |
| `un-syb-1951` | United Nations, *Statistical Yearbook 1951*, table 155, pp. 427, 429 (PDF 433, 435) | The same | Shippable | archive.org, same series |
| `un-syb-1961` | United Nations, *Statistical Yearbook 1961*, table 162, p. 480 (PDF 484). Already in the app's `SOURCES`, with other pages | The same | Shippable | https://digitallibrary.un.org/record/3845693 |
| `lon-syb-1942-44` | League of Nations, *Statistical Year-Book 1942/44*, table 95, p. 198. Already in the app | As the app's entry | Check | in `.cache/sources/` |
| `nicb-1927` | National Industrial Conference Board, *The Cost of Living in Foreign Countries* (New York, 1927), tables 42–43, pp. 205, 207 (PDF 225, 227) | Published in the US in 1927: public domain there | Shippable | archive.org `costoflivinginfo0000vari` |
| `botos` | Botos János, "A fizetőeszköz inflációja az első világháború alatt és után 1914–1924", *Múltunk*, tables 6–9, pp. 118, 124, 128, 132 | No licence stated in the file | Facts, cited. See Decisions | http://www.multunk.hu/wp-content/uploads/2017/01/botosj_15_3.pdf |
| `pogany` | Pogány Ágnes, "Munkabérek a két világháború közötti Magyarországon", table 18, p. 90 | No licence stated | Check only | https://tti.abtk.hu/images/kiadvanyok/folyoiratok/tsz/tsz1989_1-2/pogany.pdf |
| `csii-2023` | Simeonova-Ganeva, Ivanov and Ganev, "Currency reforms and inflation in communist and post-communist Bulgaria", *Proceedings of CEHR* 8 (2023), pp. 236–251: figure 2, p. 248; table 1, p. 249 | Open to read; no licence stated in the file | Text: cite. Chart: see Decisions | http://csii.bg/series/2023-8/pdf/21-Ganeva-Ivanov-Ganev-236-251.pdf |
| `pts-gg` | Polskie Towarzystwo Statystyczne, study of statistics in the *Generalne Gubernatorstwo*, pp. 139, 141 | No licence checked | Check only | https://pts.stat.gov.pl/media/GeneralneGubernatorstwo.pdf |

## Hungary 1914–24

**What it measures.** Gál's index for the trade unions: a worker's family of five in Budapest, six groups, prices
collected in the municipal markets. The base is "prices of July 1, 1914, which are expressed as 100" (NICB p. 207,
image-checked). The index was begun at the end of 1920, so 1914–19 was worked out afterwards.

| Date | Index (July 1914 = 100) | Printed ("Percent of Increase over July, 1914", Total) |
| --- | --- | --- |
| 31 Dec 1914 | 132.66 | 32.66 |
| 31 Dec 1915 | 189.59 | 89.59 |
| 31 Dec 1916 | 270.82 | 170.82 |
| 31 Dec 1917 | 445.93 | 345.93 |
| 31 Dec 1918 | 678.51 | 578.51 |
| 31 Dec 1919 | 2,116.54 | 2,016.54 |
| 31 Dec 1920 | 4,279.87 | 4,179.87 |
| 31 Dec 1921 | 5,823.57 | 5,723.57 |
| 31 Dec 1922 | 27,982.73 | 27,882.73 |
| 31 Dec 1923 | 574,100 | 574 ("000's omitted") |
| 30 June 1924 | 1,895,100 | 1,895 |
| 31 Dec 1924 | 2,082,100 | 2,082 |
| 30 June 1925 | 2,018,100 | 2,018 |

**Derived year averages.** 1914: half a year at 100, half on a log-linear path to December. 1915–20: the mean of a
log-linear path between Decembers, (b − a) / ln(b / a). 1921: through July, using Botos's −7.82% to July and +47.54%
after (these return 5,820.7 against the printed 5,823.57). 1922–24: Botos's monthly changes chained between the
printed levels, with the closing error spread evenly. 1925: December 1924, June 1925 and a 9.5% fall over the year
(Botos p. 132).

| Year | Average | Tier | Why |
| --- | --- | --- | --- |
| 1914 | 107.8 | D | Two points |
| 1915 | 159.4 | D | Year-ends only; maximum prices |
| 1916 | 227.8 | D | The same |
| 1917 | 351.1 | D | The same |
| 1918 | 554.1 | D | The same |
| 1919 | 1,264 | D | Prices tripled between the two points |
| 1920 | 3,072 | D | Year-ends only |
| 1921 | 4,407 | D | Three points |
| 1922 | 13,932 | C | Monthly; closes within 1.2% |
| 1923 | 221,705 | C | Monthly; the chain ends 12% below the printed December |
| 1924 | 1,636,329 | C | Monthly; closes within 3% |
| 1925 | 2,000,185 | join | 1,943,503 on the official index's monthly shape (−2.8%) |

**Controlled prices.** Rent was frozen: the housing column shows 0.0 until 1918 and 529.80% by the end of 1922, when
food had risen 34,646%. The basket therefore understates what anyone outside rent control paid (my inference). Botos writes that maximum prices
led "a feketepiac kialakulásához" (to a black market forming; PDF p. 18), and that black-market and free prices
hardly survive in price lists (PDF p. 11). The Statistical Office's food index used "hivatalos, nem feketepiaci
árakon" (official, not black-market, prices; PDF p. 5). No source I opened says which prices Gál used before 1920.

**Currency.** The whole run is in paper korona. The Hungarian korona left the common one at 1 to 1 in 1919, and the
pengő replaced it at 12,500 on 1927-01-01. Neither falls inside the run, so nothing in it needs rescaling. In the app
`X-AHK` uses Austria's prices, so Hungary's 1914–18 would serve no currency today.

**The 1924 fault.** The app has 1924 / 1925 = 1.0645, which is 116 / 109. The official index in gold crowns was 1.16
at 31 December 1924 (NICB table 42, image-checked), and the League's 1929 yearbook prints 116 for 1924 with a footnote
I did not find. Clio Infra follows it. The *International Labour Review* of November 1926 (pp. 718–719, text layer) has
Gál's averages in gold crowns at 110 for 1924 and 135 for 1925, so prices were lower in 1924, not higher.

## Bulgaria 1941–80

| Year | UN 1948, p. 367: all items (food), 1937 = 100 | Year | UN 1961, p. 480: all items (food), 1953 = 100 |
| --- | --- | --- | --- |
| 1939 | 106 (110) | 1952 | 108 (104) |
| 1940 | 118 (124) | 1953 | 100 (100) |
| 1941 | 143 (156) | 1954 | 89 (88) |
| 1942 | 189 (219) | 1955 | 84 (84) |
| 1943 | 240 (294) | 1956 | 77 (79) |
| 1944 | 359 (464) | 1957 | 77 (80) |
| 1945 | 540 (703) | 1958 | 77 (80) |
| 1946 | 607 (798) | 1959 | 76 (80) |
| 1947 | 675 (908) | | |

Both are image-checked. Footnote 18 of the first: "New index, original base 1939 = 100, spliced to old index, original
base July 1914 = 100." The 1949–50 edition (p. 403) repeats it and leaves 1948 and 1949 blank. The 1959 edition (p. 440)
has the same figures for 1952–58, and blanks for 1948, 1950 and 1951. Source line: "International Labour Office".
The table says nothing about coverage. (The note "Index of State retail prices" in these editions belongs to the USSR.)

**Join at 1941.** The League's index for 12 towns gives the app's own series. UN 1941/1939 = 1.349 against the app's
1.352; 1941/1940 = 1.212 against 1.236. For 1942/1941 the League has 178/135 = 1.319 and the UN 1.322.

**The chart.** Figure 2 of `csii-2023` draws a price index on 1924 = 100 for 1924–1988. I read the dashed line from the
1,800 × 2,400 bitmap against the right-hand axis (8.9 points to a pixel). Dash gaps were interpolated; 1967 is hidden
by the money line and was too. Checks against the UN's figures:

| Test | Result |
| --- | --- |
| UN / chart, 1942, 43, 44, 45, 46 | 1.576, 1.547, 1.585, 1.516, 1.597 (mean 1.564, within 3.1%) |
| UN / chart, 1953, 55, 58 (other base) | 0.1467, 0.1454, 0.1441 (within 1%) |
| App / chart, 1980 to 1987 | the app rises 17.8%, the chart 8.4% |

**1952.** The paper's table 1 (p. 249, image-checked) converts prices and wages at Z = 4·Y/100, and persons' cash at
1·Y/100. The app's link `BGO → BGM` is 100. The chart runs on smoothly across 1952, so it already allows for 25 to 1.
At 100 to 1 the app's index would need a step of four there.
On 2026-12-17 the user chose 25 to 1 for the link, so the proposed values have no step.

**Bridge (derived).** 1980 / 1947 = 706.8 / (675 / 1.564) = **1.64** in prices (1.59–1.67 with the extreme ratios
above), or 6.55 in old leva at the app's present 100 to 1. 1948 / 1947 = 463.3 / 431.6 = 1.073.

**What the paper's text says, and where it does not fit.** Inflation of "110.6%" for 1944–51 (p. 240) does not match
the chart, where 1951 is 3.0 times 1944 and 1.9 times 1945. "7.5%" for 1952–88 (p. 242) is near the chart's 5–6%.
Only the authors' table would settle this.

**Controlled prices.** After 1944 the country had "widespread scarcity, black markets, raging inflation" (p. 239).
From 1952 there were "fixed prices for all essential goods" and "substantial hidden inflationary pressures" (p. 241).
So the figures are official prices throughout, and the flat 1960s and 1970s say little about what could be bought.

## Romania 1941–70

UN 1948, p. 369, "Bucharest", 1937 = 100, image-checked; the 1949–50 edition (p. 405) is identical.

| Year | All items | Food | Year | All items | Food |
| --- | --- | --- | --- | --- | --- |
| 1938 | 105 | 107 | 1943 | 434 | 578 |
| 1939 | 112 | 115 | 1944 | 651 | 875 |
| 1940 | 152 | 164 | 1945 | 3,852 | 6,418 |
| 1941 | 218 | 272 | 1946 | 23,700 | 41,729 |
| 1942 | 321 | 416 | 1947 | 303,568 | 559,803 |

1947 carries footnote 3: "Based on fewer than 12 months." Both sources are in old lei before the reform of 1947-08-15
(20,000 to 1), by its size; the table does not say which months.

**Check.** Stănescu's table 2 (earlier pass, 1940 = 100) has 143, 211, 285, 429, 2,537 and 15,561 for 1941–46. The
UN's figures over its 1940 give 143, 211, 286, 428, 2,534 and 15,592. They are the same index.

**Join.** At 1940. The app's 1941 is Clio Infra's +39.9%, against +43.4% here. UN 1940/1938 = 1.448 against the
app's 1.482.

**Tier.** C to 1944: one city. D for 1945–47: prices rose 6 to 13 times a year. I found no opened source that says
whether the index used official or market prices, so it may well understate what people paid.

**1948–69.** Nothing usable. The only open figures are three benchmarks derived in the earlier pass (1950 = 100, 1960 =
116.3, 1970 = 108.3), from a book with restricted terms, and they do not reach back to 1947. Ljungberg's annual figures
for 1948–70 are a regression, not observations: rejected.

## Poland 1938–45

Warsaw, 1937 = 100, image-checked:

| Year | Index | Edition | Remark |
| --- | --- | --- | --- |
| 1936 | 94 | both | |
| 1938 | 98 | 1951, p. 429 | The app has 1938/1937 = 0.984 |
| 1939 | 97 | 1951, p. 429 | "fewer than 12 months" |
| 1945 | 7,597 | 1948, p. 368 | "Based on fewer than 12 months" |
| 1946 | 9,108 | 1948, p. 368 | |
| 1947 | 12,134 | 1948, p. 368 | |
| 1948 | 12,849 | 1948, p. 368 | |

Footnote 11 of the 1948 edition: "1937–1948: original base 1937 = 100." So the office itself compared the two sides.

**The app's run from 1945 is this index.** 1946/1945 = 1.199 in both; 1947/1946 = 1.332 in both.

**Bridge (derived).** 1945 / 1938 = 7,597 / 98 = **77.5**; 1946 / 1938 = 92.9. The Polish office's free-market index
for Warsaw had 1945 at 87 times 1938 (earlier pass), 12% higher.

**The occupation.** Months only, not years, and not proposed as annual values:

| Month | Index | Place and base | Source |
| --- | --- | --- | --- |
| Dec 1939 | 269 | Warsaw, Aug 1939 = 100 | earlier pass |
| Mar, May, Jul 1940 | 463, 546, 433 | the same | earlier pass |
| Jan 1943 | 4,060 (food 5,250) | Kraków, July 1939 = 100 | `pts-gg` p. 141, citing Kaliński 1996, p. 27 |
| Oct 1944 | 9,060 (food 11,800) | the same | the same |

Official prices meant little: in 1944, with 1937 = 100, bread was 182 at the official price and 2,153 on the market, and
sugar 180 and 7,624 (`pts-gg` p. 139, image-checked). I found no index for the
territories annexed to Germany.

**Currency.** The złoty passed through two exchanges at 1 to 1 (1940 and 1945), with limits per person. The app marks
both links "informational", so it does not convert through them. A joined index alone would change no result.

## Comparison with the app

| Period | App now | Proposed | Difference |
| --- | --- | --- | --- |
| HU 1914–23 | none | derived, D and C | new, 10 years |
| HU 1924 | 5.955e-31, B | 4.576e-31, C | −23.1% |
| BG 1942–47 | none | UN, C | new, 6 years |
| BG 1948–51, 1960–79 | none | chart, D | new, 24 years |
| BG 1952–59 | none | UN, C | new, 8 years |
| RO 1941 | 154.545, B | 158.492, C | +2.6% |
| RO 1942–47 | none | UN, C and D | new, 6 years |
| PL 1939 | none | 98.98, C | new, 1 year |
| PL 1940–44 | none | none | open |
| RO 1948–69 | none | none | open |

## Quantitative impact

Affected: Hungary, Bulgaria, Romania and Poland; `X-HUK`, `BGO`, `BGM`, `BGL`, `X-ROE`, `X-PLL`. New observations: 55,
of which 24 depend on the chart. The results below are derived by formula (amount ÷ lineage × index 2025 ÷ index then),
not by running the app.

| Conversion by prices | Now | Proposed |
| --- | --- | --- |
| 1,000,000 korona of 1924 in forints of 2025 | 64,481 | 83,904 (+30%) |
| 1,000 korona of 1923 in forints of 2025 | no index | 619 |
| 1,000 leva of 1940 in leva (BGN) of 2025 | not comparable | 279 |
| 1,000 leva of 1947 in leva (BGN) of 2025 | no index | 48 |
| 100 leva of 1965 in leva (BGN) of 2025 | no index | 928 |
| 1,000 lei of 1940 in lei of 1943 | no index | 2,855 |
| 100 złoty of 1938 in złoty of 1946 | not comparable | 9,294 |

Accuracy improves for Hungary 1924; the rest is coverage. Main risk: joined Bulgarian results pass through rationed and
fixed prices, and could look firmer than they are. D and the join's note answer that.

## Cross-checks done

- Hungary: prices against the dollar rate, 1922 to 1923: index × 15.9, the app's rate × 5.4. The two need not agree
  within a hyperinflation, but the app's rate for 1922 or 1923 deserves a look (R-029).
- Hungary: Pogány's table 18 gives 46.1, 68.7 and 108.1 for 1922–24 (1925 = 100), and 113.7 for the official index in
  1924. These match year-end levels in gold (1.16 / 1.02 = 1.137), not averages in paper, so they were not used.
- Bulgaria: the chart's 1946–47 rise is 13.6% (431.6 / 380.1), the National Bank's 13.9%, the UN's 11.2%.
- Poland, Romania, Bulgaria: ratios above.

## Problems found in sources

- Botos's monthly changes for 1923 compound to 505,900, not the 574,100 of the printed December. One or more months
  are wrong, or the dates differ. Using the chain alone would lower 1923 by 9%.
- The UN's 1951 edition starts a new Polish base at 1945, and its 1948/1947 is 1.042 against 1.059 in the 1948 edition.
- Ljungberg's workbook interpolates Poland 1940–45 and regresses Bulgaria 1948–84 and Romania 1948–70.

## Unverified leads

- Ivanov, Simeonova-Ganeva and Ganev, *Post-Communist Economies* 37(4), 2025, DOI 10.1080/14631377.2025.2470008:
  Bulgaria's consumer prices 1887–2023, probably in tables. Paywalled (403).
- Bulgaria's yearbook for 1962, tables 31–33, pp. 294–298 (retail price index): nsi.bg answered 522 every time.
- Pospieszalski: Warsaw May 1944 = 6,663 on July 1939 = 100. Seen only in a search extract.
- Polish statistical office, *Ceny detaliczne i koszty żywności w b. Generalnym Gubernatorstwie 1941–1944* (1971): print only.
- *Anuarul Statistic al României* 1990, p. 577: probably retail price indices back to 1950.

## Gaps

| Gap | What would settle it |
| --- | --- |
| Romania 1948–69 | The yearbook of 1990, or any issue from 1957 on, retail price index table |
| Bulgaria 1948–51, 1960–79 in printed figures | The 2025 article's appendix, or the authors' table |
| Poland 1940–44 | The 1971 volume, for food in the General Government |
| Hungary's monthly levels for 1923 | *Szakszervezeti Értesítő* 1923–24 |
| Which months Romania 1947 covers | *International Labour Review* 1947, statistical supplement |

## Searched without result

- ilo yearbook 1936 and UN 1965 on archive.org: lending copies only. ehes.org, tandfonline.com, researchgate.net: 403.
- revistadestatistica.ro: 503 for every file, twice. insse.ro: certificate failure. nsi.bg: 522, six tries.
- Global Macro Database, BIS long series (Bulgaria from 1980, Romania from 1990), wiiw working paper 255 (totals only).
- Web searches for a Warsaw index for 1939–44, for Romanian retail prices 1950–70 and for UN tables of the 1970s.
  Their summaries were often wrong, and nothing here rests on them.
