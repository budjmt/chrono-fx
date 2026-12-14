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

## 2026-12-14 · Rogers' decennial averages (Claude Code)

Thorold Rogers, _A History of Agriculture and Prices in England_ (Oxford, 1866–1902), averages money wages from many
college, manor and building accounts. The scans are in the public domain (Internet Archive, University of Toronto
copies, `possible-copyright-status` "NOT_IN_COPYRIGHT"). Every figure below was read from the page image. The OCR
text layer garbles the fractions. Rows are in [the evidence register](data/english-day-wages.csv), ids `rogers-*`.

- **1401–1582: vol. IV (1882), Table II, "Decennial Average Prices of Labour", p. 524, column "Mason's labourer"**
  ([PDF p. 550](https://archive.org/download/historyofagricul04rogeuoft/historyofagricul04rogeuoft.pdf#page=550)).
  In pence a day: 3¾, 4, 4¼, 3¾, 4¼, 4¼, 4, 4¼, 4¼, 3¾ (1401–1500); 4, 4, 4¼, 4¼, 4¾, 6¾, 7½, 8 (1501–1582).
  Terms (p. 501): "it is occasionally difficult to determine whether the labourer was not fed as well as paid";
  boarded workers' wages are "a penny or twopence a day less than the ordinary rate"; and "I have therefore been
  constrained to omit all the Hickling entries from my averages". So the averages are cash wages, with board
  excluded where Rogers could tell. London entries are marked in the yearly table and are higher before the
  sixteenth-century rise (p. 500).
- **1583–1702: vol. V (1887), weekly averages, p. 673, column "Labourer to artisan"**
  ([PDF p. 699](https://archive.org/download/historyofagricul05rogeuoft/historyofagricul05rogeuoft.pdf#page=699)).
  In s. d. a week: 4 0, 4 0, 4 0, 4 0¼, 4 4¼, 5 0, 5 10½, 6 0, 6 1¼, 6 3, 6 1¼, 9 2¼. **Derived:** a day is the week
  ÷ 6. The yearly table (pp. 665–671) gives 8d a day for 1583–1615, which is 4s 0d ÷ 6. The last decade is
  London-weighted: pp. 670–671 mark 1697–1703's 1s 8d "London in average".
- **1259–1400: vol. I (1866), Table IV, pp. 321–322.** It has no column for a labourer on his own, only "Tiler and
  Man", "Slater and Man" and the thatcher's "Help": 1⅛d in 1341–50, 2d or more from 1361 (p. 321; the raw scan,
  not the cropped PDF, shows the full width). That column is a helper's wage, often a boy's or a woman's, so it
  doesn't join to the mason's labourer. The 1350/1400 join still rests on Westminster (3d, 1351–52) and Curtler.
- **1703–1793: vol. VII (1902)** gives individual entries and Arthur Young's tours (part II, document XI), with no
  computed averages. An average would have to be derived from the entries. Not done.

**Comparison.** The decade figures agree with Curtler's period summaries (4d for 1401–1540, p. 348; Curtler draws on
Rogers, so this is a consistency check, not corroboration). The 1690s London-weighted 20d (1697–1703) sits a little
above St Paul's 16–18d schedule. The 1401–10 mason's labourer at 3¾d is 2½ times the 1342–50 statute ceiling (1½d,
the app's anchor), and close to Westminster's 3d of 1351–52. The statute figure is a summer ceiling, not a wage paid,
and the post-plague rise is in every series.

**Proposed for `X-XWG` (hub GBP, days per pound = 240 ÷ pence a day):** the ten 1401–1500 decades as anchors
(year = decade's middle, span 5, tier C), 54⅔ to 64 days for a pound. Those fall within spec F9's "before 1500". The
1501–1702 decades (C; the 1693–1702 decade D, London-weighted) would only be used if F9 offers "in days of work"
after 1500. That is the user's decision.

## 2026-12-14 · Rogers vol. VII, 1703–1793 (Claude Code, R-083)

Vol. VII part I (1902) prints "Prices of Labour" for 1703–1793 on pp. 493–528
([PDF pp. 513–548](https://archive.org/details/historyofagricul07rogeuoft)) with no averages. The editor, Rogers' son,
says he added "a considerable number of prices of labour … chiefly from the North and East Ridings of Yorkshire"
(p. 493). Each page has four columns of year, place, work, and entries such as "Lab. 3. 70 @ 1/8." (three labourers,
70 days, 1s 8d a day).

**Method.** The scan's text layer is unusable for these tables. Each column was cropped at 450 dpi and read with
Tesseract (psm 6); lines with "labour" were located, cropped with the lines below, and every figure was read from the
image, page 493 wholly by eye. Years come from the section headings within the page's range; places from the headings,
checked by eye where the OCR was unsure (1782–1789 are all Brandsby). 453 day rates are in
[rogers-vol7-entries.csv](data/rogers-vol7-entries.csv), with printed and PDF pages. Recall is incomplete: lines the
OCR misread were missed, and the Brandsby wage book holds more than was read.

**What the entries show.**

| Rogers decade | Outside London and Yorkshire: n, median | London: n, median | Yorkshire: n, median |
| ------------- | --------------------------------------- | ----------------- | -------------------- |
| 1703–1712     | 12, 13d                                 | 33, 20d           | —                    |
| 1713–1722     | 23, 12d                                 | 3, 20d            | —                    |
| 1723–1732     | 2, 13d                                  | —                 | —                    |
| 1733–1742     | 5, 14d                                  | —                 | 123, 10d             |
| 1743–1752     | 4, 14d                                  | —                 | 47, 8d               |
| 1753–1762     | 6, 14d                                  | —                 | —                    |
| 1763–1772     | 9, 14d                                  | —                 | —                    |
| 1773–1782     | 2, 16d                                  | —                 | 40, 16½d             |
| 1783–1793     | —                                       | —                 | 124, 16d             |

Entries with no place in their heading are counted outside London and Yorkshire before 1740 (they sit among Harting's,
Netherton's and Selling's) and left out after (they sit among Yorkshire's). Cambridge's King's College paid a labourer
14d a day from 1704 to 1770, the longest consistent run. London's 20d agrees with Rogers' London-weighted 18⅜d of the
1690s. Brandsby's winter rates of 6–8d (1740s) are far below the south's.

**Integrated** as `X-XWG` points (tier D, derived): the "outside London and Yorkshire" medians, 1723–1732 left to
interpolation, and 1783–1793 from Brandsby, which agrees with the 1770s' 16d. London is left out because Rogers' own
averages kept London out before the 1690s, so the series stays comparable; Yorkshire because its farm wages are a
region's. The result: 13d in 1703–1712 (18.5 days for a pound) to 16d from 1773 (15 days).

**Not done.** Arthur Young's tours (part II, document XI), a check about 1770: part II's scan was not read. Bowley and
the Board of Trade for 1794–1914.

## 2026-12-14 · Bowley's farm wages, 1795–1893 (Claude Code)

A. L. Bowley, _Wages in the United Kingdom in the Nineteenth Century_ (Cambridge, 1900;
[Internet Archive](https://archive.org/details/wagesinunitedkin00bowl)), ends with a fold-out table of agricultural
labourers' nominal weekly wages by county and inquiry, with a "General Average" for England (read from the page
image, PDF p. 167). Section IV (pp. 25–35) says the tables "summarize the information as to the ordinary weekly
wages" (p. 25), that local differences "tend to be eliminated in the general average" (p. 30), and that drink and
perquisites are left out (p. 27).

| Inquiry  | General average | Pence a day (÷ 6) | Used        |
| -------- | --------------- | ----------------- | ----------- |
| 1767–70  | 7s 3d           | 14.5              | no (Rogers) |
| 1795     | 9s 0d           | 18                | yes         |
| 1824     | 9s 6d           | 19                | yes         |
| 1832–33  | 10s 3d          | 20.5              | yes         |
| 1833     | 10s 8d          | 21.3              | no          |
| 1837     | 10s 3d          | 20.5              | yes         |
| 1851     | 9s 7d           | 19.2              | yes         |
| 1860–61  | 11s 7d          | 23.2              | yes         |
| 1867–71  | 12s 5d          | 24.8              | yes         |
| 1879–81  | 13s 9d          | 27.5              | yes         |
| 1892–93  | 13s 4d          | 26.7              | yes         |

Young's 1767–70 average, 14½d a day, matches the 14d derived from Rogers vol. VII for 1763–1772, a check on R-083.
Integrated as `X-XWG` points, C, interpolated between (E); "in days of work" offered before 1894. Still open: 1894–2009
(Bowley's later work and the Board of Trade's), and 1351–1400.

## 2026-12-14 · The Board of Trade's index, 1894–1913 (Claude Code)

The _Seventeenth Abstract of Labour Statistics_ (HMSO, 1916), p. 67, gives yearly index numbers (1900 = 100) of the
weekly cash wages of ordinary farm labourers in England and Wales, from the same 156 farms (1913: 135), 1880–1913,
"based on the rates of cash wages for an ordinary full week". Read from the page image. Chained to Bowley's 1892–93
average (13s 4d) at the index's 1892–93 mean of 93.45, they give a day of 26.4d in 1894, 28.5d in 1900, 29.9d in
1912 and 31.1d in 1913 (derived). Check on the overlap: 1880 92.6 to 1892–93 93.45 (+1%) against Bowley's 13s 9d to
13s 4d (−3%); the farms are fixed, Bowley's counties' averages are not, so the level carries a few per cent of
uncertainty and the points stay C.

## 2026-12-14 · Farm workers' minimum wages from Hansard, 1921–1981 (Claude Code)

Ministers' answers in the Commons give the average minimum weekly wage of ordinary adult male farm workers in
England and Wales for 1921, 1927, 1930, 1935–39, 1945–52, 1969, 1974 and 1981 (figures and dates in
m0-data-sources.md, "English day wages, 1921–1981"). Each answer is a `DOCS` entry, its quote checked against the
page. A day is a sixth of the week while the answers give no hours, eight hours at the hourly rate from 1969 (44
hours) and 1974 (40 hours): 7s 9d in 1921, 5s 3d in 1927, 19s 5d in 1951, £2 2s in 1969, £4.36 in 1974 and £12.80
in 1981 (derived). Rated C: the minimum is the standard rate for an ordinary week, below earnings (in 1968, £15 13s
9d against £11 11s). The 8 March 1928 answer puts 1914 at "the estimated weekly wage of 18s." against 15s 7d from
the Board of Trade's index for 1913; not used. hansard.parliament.uk answered the bot with HTTP 403, so the later
answers (1982 on) were not read; a backbencher's £16.20 for 1972 was left out.

## 2026-12-14 · The hourly farm minimum, 1983–2007 (Claude Code)

A read-only search of Hansard in a browser (hansard.parliament.uk refuses scripts) found no minister stating the
standard rate for 1982–2007 except Angela Eagle's "£4.20 an hour for ordinary labourers" (16 July 1997), which two
members contradicted from the order in 1998 (£4.12), and a minister's 2008 table of the Agricultural Wages Order's
grades for 2006–07 (grade 2, £5.74). Members gave £1·89 (1983), £4.12 (1998) and £4.57 (2000). Integrated as
eight hours at the hourly rate: the speeches D, 2006–07 C; quotes checked on TheyWorkForYou. Figures and the
left-out statements are in m0-data-sources.md, "English day wages, 1983–2007". Pre-2000 written answers were not
searchable (neither Hansard's search nor TheyWorkForYou indexes them), so ministers' answers for 1982–1999 may
exist unread.

## 2026-12-14 · The Wages Board's reports: 1953–1961 and 2009 (Claude Code)

MAFF's report of 1962 (Appendix VI, p. 37) lists every national minimum for adult male farm workers from March
1945 to January 1961 with the week's hours; Defra's report for 2009 gives the grade 2 standard worker's £6.26 an
hour (to 30 September 2009). Points for 1953–1961 (the rate on 1 July, eight hours at the hourly rate) and 2009, C.
England's series now runs unbroken, with interpolation between points, from 1401 to 2009, and the US minimum wage
takes over in 2010. Weakest stretch: 1983–1997, members' speeches (D) with 1984–97 interpolated (since narrowed, below).

## 2026-12-14 · 1982–84 from a minister's table (Claude Code)

A scan of the written answers listed on the yearly pages of the agriculture ministers of 1982–99, and of the members
who asked about farm pay, on api.parliament.uk (about 100 answers) found one table of the statutory minimum: 4 March
1985, £70.40 (1982), £75.40 (1983) and £82.80 (1984) for a 40-hour week, in June of each year. Integrated (C); the
1983 speech (D) is dropped, as it agrees. 1985–1997 now has no point and is interpolated between £82.80 (1984) and
the members' £4.12 an hour (1998).

Register fixes in the same pass: `english-day-wages.csv` rows added on 2026-12-14 had Windows line endings (now
`\n`, as the rest), and `cash_pence_per_day` is in new pence from 1971 (the 1974, 1981 and 2009 rows had been given
in old-pence equivalents).

## 2026-12-14 · 1964–65 from a minister's answer (Claude Code)

The same scan for 1961–68 and 1914–20 found one rate: £9 10s for 45 hours to 3 January 1965 and £10 2s from 4
January 1965 (8 February 1966). Integrated, C. Nothing for 1914–20 but Prothero's proposed 25s floor of 1917, left
out (m0-data-sources.md, "English day wages, 1964–1965").

## 2026-12-14 · The war years, 1915–1920, from Bowley (1921) (Claude Code)

Bowley's _Prices and Wages in the United Kingdom, 1914–1920_, Table LXV (p. 172), estimates ordinary farm labourers'
average weekly wages in England and Wales, allowances included, at seven dates from July 1914 to August 1920.
Points for 1915, 1917, 1918, 1919 and 1920 (May), a sixth of the week, C. July 1914 (16s 10d) is left out as it
counts allowances, unlike the Board of Trade's cash series to 1913. 1914 and 1916 are interpolated. Details in
m0-data-sources.md, "English day wages, 1915–1920".

## 2026-12-14 · 1351–1400 from Rogers' thatcher (Claude Code)

Rogers vols. I–II (1866) price no unskilled man by the day: their labour tables have threshing, reaping and mowing
by the piece, the thatcher by the day, and artisans (vol. II, p. 273). The thatcher's own day wage, which Rogers
counts "practically an agricultural labourer", is taken from vol. I Table IV (p. 321, page image): 3½, 3½, 4⅛, 3⅞
and 4⅛ pence for the decades 1351–1400. Integrated as D, the method of vol. IV's decades. The thatcher's help is
"generally a woman" (vol. I, p. 273) and is not used. The level sits a little above Westminster's 3d (1351–52) and
Curtler's 3d, and joins the mason's labourer's 3¾d of 1401–10. A labourer's own series would replace it.

## 2026-12-14 · 1351–1400: Curtler's labourer in place of the thatcher (R-085, Claude Code)

The user chose Curtler's "Labourer per day without food", 3d for 1351–1400 (p. 348, re-read from the page image),
over Rogers' thatcher. One point, 1375 ± 25, D; 1350 stays with the statute's point and 1400 with Rogers' 1401–10.

## 2026-12-14 · 1995 and 1997 from the House of Commons Library (R-084, Claude Code)

Research Papers 95/7 (17 January 1995: "currently £145.09 for a 39 hour week") and 97/133 (4 December 1997, p. 23:
£4.12 an hour for full-time standard workers aged 19 or over, Order of 1 June 1997) give two points in the 1985–97
gap, C. Read in a browser, as the Library's file server refuses scripts. 1985–94 and 1996 stay interpolated.

## 2026-12-14 · 1998 from the Wages Board's report (R-084, Claude Code)

The _Report on Wages in Agriculture_ for 1998 (1999), Appendix II, p. 25: basic pay of standard workers £160.85 a week
to 6 June 1998 and £166.08 from 7 June. With 39 hours (RP 95/7), £160.85 is £4.12 an hour, as a member said in March
1998. 1998 now rests on the report (C), not the speech (D).

## 2026-12-14 · 1962–2008 from the Wages Board's own tables (R-084, Claude Code)

An FOI release on WhatDoTheyKnow ("History of Agricultural Wages") holds the Board's spreadsheets of minimum rates for
1961–1979 and 1980–2009. They agree with every figure taken from Hansard, the Commons Library and the Board's
reports, and fill every year 1962–2008 except 1963. Details in m0-data-sources.md (2026-12-14).
