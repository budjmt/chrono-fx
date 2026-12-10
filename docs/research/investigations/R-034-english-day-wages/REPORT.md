# R-034 verification · English day wages

Local check on 2026-12-08 at revision `844ba8c`, history `history-eadc6b0213b9`. See the [Deep Research report](R-034-english-day-wages-REPORT.md), [evidence register](data/english-day-wages.csv) and [conversion replay](data/check-wage-baseline.mts).

## 1351–1500 pilot

The accounts of St Stephen’s Chapel at Westminster give day wages paid to building labourers at the same site before and after the Statute of Labourers. The edition’s Tables 5b and 5c label the row “Labourers”. Account 35, 1342–43 (TNA E 101/470/13), and account 38, 1347–48 (E 101/470/18), both give seasonal rates of 3d and 2½d a day. The 1351–52 portion of account 40 (E 101/471/6, the full account spans 1351–54) gives 3d. Table 5c footnote 1 states, “No seasonal variation in wages.” Workday hours and any keep were unverified for these rows. The account register and both printed tables were inspected. The 2020 edition reserves rights. The selected facts support comparison. Clearance for reproducing the edition or distributing an extraction remains open. [Ayers and Jurkowski, accounts register](https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf#page=7), [Table 5b, printed p. 78](https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf#page=89), [Table 5c, printed p. 79](https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf#page=90).

Table 5c also gives season-varying pay in accounts 42 and 46 for 1353–54 and 1355–56. Recover the exact pay intervals and terms from the account rows before deriving a rate for a particular date. The 1482 Stebbing observation remains a lead. The article’s PDF route returned HTTP 404 on direct retrieval, and the available text could not establish what the table shading says about food. [Table 5c](https://api.pageplace.de/preview/DT0400.9781787446151_A43370289/preview-9781787446151_A43370289.pdf#page=90), [Whittle and Jiang, Table 9 lead](R-034-english-day-wages-REPORT.md#42-independent-dated-record-lead-stebbing-1482).

Curtler’s 1909 Appendix I was checked on the page image. “Labourer per day without food” gives 2d for 1261–1350, 3d for 1351–1400 and 4d for 1401–1540. These are period summaries from earlier compilations. The agreement at 3d is a plausibility check. It neither establishes an annual rate nor identifies an independent comparison for the Westminster account. [Curtler, p. 348](https://archive.org/download/shorthistoryofen00curtuoft/shorthistoryofen00curtuoft.pdf#page=360).

## 1501–1750 and 1751–1914

- The CC BY 4.0 St Paul’s article describes the general building labourer schedule as “paid 16d per day” in the colder season and “paid 18d per day” in the longer-day season. The authors report no food or beer paid by the cathedral. Footnote 9 gives gaps from October 1674 to October 1675 and June 1710 to June 1714. The schedule is a site-level description with exceptions. Use the footnote dates, separate ordinary and night shifts, and recover the underlying wage rows before deriving annual averages. The ICPSR replication redirect returned HTTP 403, so file terms and the exact underlying rows remain unverified. [Paker, Stephenson and Wallis, building labourers and footnote 9](https://doi.org/10.1017/S0022050723000347), [replication deposit](https://doi.org/10.3886/E182784V1).
- A separate dated wage in the older literature is available for Surrey in 1780. Curtler’s p. 354 table says “Day labourer, per day, in winter” and identifies 1s 4d winter and 1s 6d summer, or 16d and 18d. Its footnote cites Trusler, *Practical Husbandry*, p. 153. The table was image-checked. The cited original, exact day length and any keep still need checking. This gives a local dated comparison. [Curtler, p. 354](https://archive.org/download/shorthistoryofen00curtuoft/shorthistoryofen00curtuoft.pdf#page=366).
- The later local enquiries and open hourly and weekly dataset leads remain in the incoming report. No native daily series was established through 1914. Check daily units or use independently documented, matching hours before deriving any day equivalent. [Later packet and acquisition paths](R-034-english-day-wages-REPORT.md).

## Quantitative impact

The shipped `X-XWG` GBP anchor gives £1 → **160 workdays (D)** in 1342–50, based on a mason’s servant’s statutory rate of 1½d/day. The replay produced that result at 1342, 1347 and 1350. It returned `no-history-rate` at 1351, 1352, 1482, 1677, 1700, 1748, 1780, 1903 and 1914. Day equivalents below are derived as 240 old pence per pound divided by the recorded cash pence per day. [App source entry](../../../../scripts/data/sources/ancient.ts), [replay](data/check-wage-baseline.mts).

| Comparison | £1 in workdays | Change from same-date app result |
| --- | ---: | --- |
| Westminster, 1347–48, 3d or 2½d | 80 or 96 | −80 (−50%) or −64 (−40%) |
| Westminster, 1351–52, 3d | 80 | No app rate |
| St Paul’s, typical seasonal schedule during 1672–1748 | 15 or 13⅓ | No app rate on the sample dates |
| Surrey, 1780, winter or summer | 15 or 13⅓ | No app rate |

The Westminster pilot supplies **one account-period benchmark** beyond the shipped English interval. The Surrey comparison supplies **one dated locality with two seasonal rates**. The St Paul’s paper adds one published site schedule. Neither annual coverage nor an annual national accuracy improvement is measurable from these materials. The present gain is coverage of cited comparisons and greater clarity about what the 1342–50 figure measures. Using a site rate as a generic day of work could override a valid statutory comparison or extend an English rate to unrelated places. Preserve both locality and work category in any proposed display or calculation.
