# R-108: Syria's prices in 2013 and 2014 (research report, 2026-12-17)

For ChronoFX, task R-108 from [BACKLOG.md](../../BACKLOG.md#r-108). Builds on [R-009](../R-009-stale-price-indices/REPORT.md).
Researched by: Claude Code (Opus 5.5), as a research agent.

Conventions: tiers as the app's (A Official, B Secondary, C Uncertain, D Rough). **Derived** marks arithmetic of mine. "The bureau" is
Syria's Central Bureau of Statistics; "the commission" is the Planning and Statistics Commission, which published the study of 2026.
Downloads: `.cache/research/R-108/`, with the commission's study in `.cache/research/R-009/sy/`. The bureau's bulletins are web
tables, read from their HTML. The commission's tables were read from the page image.

## Headline findings

1. **The commission is right and the app is wrong.** The bureau's own monthly tables for 2011–2016 (2010 = 100) average 106.3, 145.07,
   264.54, 324.16, 448.83 and 662.95. Those are the commission's annual figures to within 0.02.
2. **The app's error is a break of base in the IMF's monthly index,** which the World Bank's annual figures average. To
   September 2012 the IMF has the bureau's old index (2005 = 100) times 1.02555. From October 2013 it has the new one (2010 = 100), equal to
   the bureau's in every month to December 2016. The two were joined without rescaling, so the IMF's "2010 = 100" index averages 145.73 in 2010.
3. **The two part in October 2012.** From November to March 2013 the IMF's index rises by the same 2.73% every month. The bureau's (2010 = 100) rises by
   between 1.9% and 11.0%. By October 2013 the gap is complete.
4. **The bureau's bulletins of the time agree.** Its bulletin for June 2013 prints annual inflation of 92.13%. The app's source has 41.5% for that month.
5. **No governorates are missing from either.** Both are the same national index, and the bureau printed all 14 governorates through the
   war. How it collected prices in areas outside government control isn't stated.
6. **Recommended:** replace 2011–2019 with the commission's index, tier B (A now). Amounts from 2010 or earlier, carried by Syrian
   prices to 2014 or later, rise by 45.7%; from 2013, by 10.5%. Nothing changes between 2014 and 2025.

## Sources found

| Key   | Source                                                                                                                                                        | Licence or terms                                                                                     | Use                                                                        | URL                                                                                                                                                                                            |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PSC   | Planning and Statistics Commission, study of inflation in Syria 2010–2025 (Arabic, 2026): table 3, p. 12; tables 32–33, pp. 44–45                              | Site footer: "جميع الحقوق محفوظة" (all rights reserved)                                                | Ship with attribution (user's decisions of 2026-12-17, for 2020–2025 and then 2011–2019) | https://psc.gov.sy/EG8/Studies/inflation-2010-2025.pdf                                                                                                                                         |
| CBS10 | Bureau, "Consumer prices index (cpi) by months during 2011 [… 2016] Year basis (2010=100)", six sheets, captured 2018-02-10                                   | None found                                                                                           | Check                                                                      | https://web.archive.org/web/20180210152438/http://www.cbssyr.sy:80/CPI/cpi-allmonth-11_16.files/sheet003.htm (2013; the other years are sheets 001–006, files named in `data/syria-monthly.csv`) |
| CBS05 | Bureau, "Consumer prices index (cpi) by governorates during [month] (2005=100)", 2011–2013                                                                     | None found                                                                                           | Check                                                                      | Example: https://web.archive.org/web/20140401080901/http://www.cbssyr.sy:80/CPI/cpi-month-2013.files/sheet009.htm (September 2013)                                                                |
| CBSJ  | Bureau, "Annual inflation for June 2013", captured 2014-01-08                                                                                                 | None found                                                                                           | Check                                                                      | https://web.archive.org/web/20140108013013/http://cbssyr.sy:80/CPI/inflation_June_2013.htm                                                                                                     |
| IMF   | IMF, Consumer Price Index, `SYR.CPI._T.IX.M`, dataset 5.0.0, retrieved 2026-12-17                                                                             | Non-commercial reuse with attribution, as registered in the app                                       | In the app now, through the World Bank                                     | https://api.imf.org/external/sdmx/2.1/data/IMF.STA,CPI/SYR....M                                                                                                                                |
| ILO   | ILO, description of Syria's CPI, 2013                                                                                                                         | Not checked                                                                                          | Coverage                                                                   | https://webapps.ilo.org/ilostat-files/SSM/SSM1_NEW/E/SYR_CPI_Descriptions%20-2013.pdf                                                                                                           |
| CH    | Butter, _Syria's Economy: Picking up the Pieces_, Chatham House, 2015, pp. 24–25                                                                              | Not checked                                                                                          | Check                                                                      | https://www.chathamhouse.org/sites/default/files/field/field_document/20150623SyriaEconomyButter.pdf                                                                                           |
| SCPR  | Syrian Center for Policy Research, _Alienation and Violence_ (2015), p. 33; _Confronting Fragmentation_ (2016), p. 35                                        | Not checked                                                                                          | Coverage                                                                   | https://www.unrwa.org/sites/default/files/alienation_and_violence_impact_of_the_syria_crisis_in_2014_eng.pdf                                                                                   |
| WAT   | _Al-Watan_, Damascus, early 2019, quoting the bureau's director on 2018                                                                                       | Not checked                                                                                          | Check                                                                      | "التضخم في العام الماضي هو الأقل خلال الحرب", alwatan.sy                                                                                                                                         |
| EMA   | _Emarat Al Youm_, 14 May 2014, on the bureau's figures for 2013                                                                                               | Not checked                                                                                          | Check                                                                      | https://www.emaratalyoum.com/politics/news/2014-05-14-1.675882                                                                                                                                 |

## Main tables

### Annual figures proposed

Unit: index, 2010 = 100, annual average, national. Source: PSC, table 3, p. 12, image-checked. Full table with the app's values:
[data/syria-annual.csv](data/syria-annual.csv).

| Year | Proposed | Change | Bureau's monthly mean (derived) | Printed by the bureau | App now (A) | Change | Proposed over app |
| ---- | -------- | ------ | ------------------------------- | --------------------- | ----------- | ------ | ----------------- |
| 2010 | 100      |        |                                 |                       | 100.000     | 4.4%   |                   |
| 2011 | 106.30   | 6.3%   | 106.30                          | 106.3                 | 104.753     | 4.8%   | +1.5%             |
| 2012 | 145.07   | 36.5%  | 145.07                          | 145.1                 | 143.200     | 36.7%  | +1.3%             |
| 2013 | 264.54   | 82.4%  | 264.54                          | 264.5                 | 200.526     | 40.0%  | +31.9%            |
| 2014 | 324.17   | 22.5%  | 324.16                          | 324.2                 | 222.437     | 10.9%  | +45.7%            |
| 2015 | 448.84   | 38.5%  | 448.83                          | 448.8                 | 307.989     | 38.5%  | +45.7%            |
| 2016 | 662.95   | 47.7%  | 662.95                          | 662.9                 | 454.916     | 47.7%  | +45.7%            |
| 2017 | 782.78   | 18.1%  |                                 |                       | 537.143     | 18.1%  | +45.7%            |
| 2018 | 790.14   | 0.9%   |                                 |                       | 542.198     | 0.9%   | +45.7%            |
| 2019 | 896.16   | 13.4%  |                                 |                       | 614.947     | 13.4%  | +45.7%            |

For 2017–2019 the IMF's own unscaled index averages 782.78, 790.15 and 896.16 (derived): the same figures.

**Tier B, "official figures with a caveat".** The index is official and its months are known to 2016. The caveats: it comes from a
later study, and wartime collection is undocumented. [Independent estimates](#what-the-index-covers-in-wartime) suggest that it runs low from 2015.

### Where the series part

National index, all items. "Old" is 2005 = 100, "new" is 2010 = 100. All months: [data/syria-monthly.csv](data/syria-monthly.csv).

| Month   | Bureau, old | Bureau, new | IMF, unscaled | IMF ÷ old | IMF ÷ new | Monthly change: IMF | Bureau, new |
| ------- | ----------- | ----------- | ------------- | --------- | --------- | ------------------- | ----------- |
| 2011-12 | 165.06      | 115.6       | 169.28        | 1.0256    | 1.464     | 6.7%                | 5.2%        |
| 2012-02 | 178.53      | 128.2       | 183.09        | 1.0256    | 1.428     | 3.6%                | 3.3%        |
| 2012-09 | 220.28      | 156.1       | 225.91        | 1.0256    | 1.447     | 8.1%                | 8.0%        |
| 2012-10 | 226.12      | 159.7       | 232.97        | 1.0303    | 1.459     | 3.12%               | 2.3%        |
| 2012-11 | 231.24      | 162.7       | 239.32        | 1.0350    | 1.471     | 2.73%               | 1.9%        |
| 2012-12 | 256.22      | 177.9       | 245.85        | 0.960     | 1.382     | 2.73%               | 9.3%        |
| 2013-01 | 262.70      | 181.5       | 252.57        | 0.961     | 1.392     | 2.73%               | 2.0%        |
| 2013-02 | 270.48      | 185.8       | 259.45        | 0.959     | 1.396     | 2.73%               | 2.4%        |
| 2013-03 | 299.55      | 206.3       | 266.54        | 0.890     | 1.292     | 2.73%               | 11.0%       |
| 2013-06 | 376.50      | 257.4       | 284.46        | 0.756     | 1.105     | 3.9%                | 16.9%       |
| 2013-07 | 423.80      | 288.4       | 291.64        | 0.688     | 1.011     | 2.5%                | 12.0%       |
| 2013-09 | 487.30      | 331.8       | 321.47        | 0.660     | 0.969     | 5.0%                | 7.8%        |
| 2013-10 | 491.56      | 332.3       | 332.30        | 0.676     | 1.000     | 3.4%                | 0.2%        |
| 2013-11 | 480.84      | 324.1       | 324.10        | 0.674     | 1.000     | −2.5%               | −2.5%       |
| 2013-12 | 482.47      | 326.6       | 326.60        | 0.677     | 1.000     | 0.8%                | 0.8%        |
| 2014-01 |             | 309.7       | 309.70        |           | 1.000     | −5.2%               | −5.2%       |

- **Before the break.** 1.02555 is 145.7303 ÷ 142.10, the IMF's mean for 2010 over the bureau's (derived). It holds in every month from November 2011,
  the first old-base month opened, to September 2012. In October the ratio is 1.0303.
- **The join.** Five equal monthly steps to March 2013 are what straight-line filling gives. **Inference:** those months were interpolated.
  April to September 2013 match neither base, and I found no source for them.
- **The proof of the missing rescaling.** The app divides the whole IMF series by 145.73, though from October 2013 it is already on 2010 = 100. That
  gives 324.158 ÷ 1.457303 = 222.44 for 2014, the app's value, and explains the steady ratio of 1.457 that R-009 found.

### The bureau's reports of the time

| What                                  | Figure                                           | Source and quote                                                                                                                     |
| ------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| June 2013 on June 2012                | +92.13% (376.49 against 195.96, 2005 = 100)      | CBSJ, row "جميع السلع": "1000.00, 319.98, 376.49, 195.96, 17.66, 92.13"                                                              |
| 2013 on 2012, old base                | about +90%                                       | EMA: "نسبة التضخم بين العامين 2012 و2013، بلغت نحو 90%، في مقابل 37% بين العامين 2011 و2012"                                          |
| 2013 on 2012, annual average, old base | +88%                                             | CH, p. 24: "from 4.2 per cent in 2011 to 37 per cent in 2012, and to 88 per cent in 2013"                                            |
| The change of base                    | from January 2014                                | CH, p. 24: "The index was rebased, with effect from the beginning of 2014, with the base year adjusted to 2010 from 2005"            |
| 2013 and 2014, new base               | +82.3% and +22.6%                                | WAT: "بلغ ذروته عام 2013 مسجلاً 82.3 بالمئة، على حين بلغ 22.6 بالمئة عام 2014"                                                         |

The bureau's old-base months average 204.60 in 2012 and 387.94 in 2013, a rise of 89.6% (derived). 387.94 is the figure the press gave for 2013.

So the bureau published 88–90% at first and 82% after it moved to new weights. Never 40%. The lower new figure comes with a food
weight of 399.0 per thousand, against 418.6 before.

## What the index covers in wartime

The commission's index, the bureau's and the app's are one index, so they cover the same people. No difference of coverage explains the gap.

- **On paper: the whole country.** The ILO's sheet has "Price collection: Nation-wide" and "980 urban and rural areas". It describes the method, not how the war changed it.
- **In the tables: all 14 governorates,** in every monthly bulletin opened, from November 2011 to March 2014
  ([data/syria-governorates.csv](data/syria-governorates.csv)). Idlib, Aleppo, Rakka and Deir ez-Zor have figures of their own, which move
  differently. In September 2013 Aleppo stands at 623.44 and Damascus at 418.03, against 487.30 for the country.
- **Not stated:** who collected prices in besieged areas or those outside government control, and how many were filled in. The ILO's sheet says that
  missing prices "are replaced by the average price of the group".
- **Prices there were probably higher.** SCPR: "prices in the conflict zones usually higher than elsewhere due to scarcity" (2015, p. 33).
- **Doubt from 2015.** SCPR says the official index "underestimated the increase in the prices of basic goods that occurred in January" 2015, and
  puts 2015 at 53.4% with its own projection (2016, pp. 35–36), against the bureau's 38.5%. An LSE study puts the index "in January 2020 at 1676
  points" (2010 = 100; abstract read only), where the official one is about 1,091 for December 2019 (derived). Neither gives a full series to ship.

## Comparison with the app

Baseline `1dc25318`, history `history-793a2fcedad2`. See the annual table above. The largest difference is 45.7%, from 2014 on.

**A check through the dollar** (derived, the app's own rates). A dollar of 2010, changed into pounds, carried by Syrian prices and
changed back, should stay within reach of US prices:

| To   | App's index now | Proposed | US prices |
| ---- | --------------- | -------- | --------- |
| 2013 | $0.85           | $1.12    | $1.07     |
| 2014 | $0.67           | $0.97    | $1.09     |
| 2019 | $0.65           | $0.95    | $1.17     |
| 2025 | $0.69           | $1.00    | $1.48     |

The proposed index is closer in all four. This supports the choice but doesn't prove it.

## Quantitative impact

What 100 old Syrian pounds become through Syrian prices ([data/sample-conversions.csv](data/sample-conversions.csv), derived; 2025 uses R-009's chained figures):

| From | To   | Now      | Proposed | Change |
| ---- | ---- | -------- | -------- | ------ |
| 2010 | 2013 | 200.5    | 264.5    | +31.9% |
| 2010 | 2019 | 614.9    | 896.2    | +45.7% |
| 2012 | 2019 | 429.4    | 617.7    | +43.9% |
| 2013 | 2019 | 306.7    | 338.8    | +10.5% |
| 2014 | 2019 | 276.5    | 276.4    | 0.0%   |
| 2010 | 2025 | 16,564.0 | 24,138.6 | +45.7% |
| 2013 | 2025 | 8,260.3  | 9,124.8  | +10.5% |
| 2019 | 2025 | 2,693.6  | 2,693.6  | 0.0%   |

- **Affected:** Syria's prices (`SY`) and the old pound (`X-SYL`), and any amount carried by Syrian prices across 2011–2013. Amounts from before 2010
  change by the same 45.7% when carried to 2014 or later.
- **R-009's 2020–2025:** their levels rise by 45.73%, because they hang on 2019. Their yearly changes, and any conversion between 2014 and 2025, don't move.
- **New years covered:** none. Nine values replaced. **Kind of change:** accuracy.
- **High inflation:** 2013 rises by a factor of 1.82, below the app's 2, so it isn't marked as a year of high inflation and the exchange rate keeps its tier.
- **Risk:** low. 2011 and 2012 move by 1.5% and 1.3%, from the bureau's newer weights.

I ran no builder. These figures are computed from the series.

## Cross-checks done

- The bureau's monthly tables average to its own printed annual figures for all six years, within rounding.
- The commission's quarters for 2013 (191.2, 230.0, 309.3, 327.7; p. 44, image-checked) equal the means of the bureau's months: 191.20, 229.97, 309.33, 327.67.
- The IMF's months equal the bureau's in all 39 months from October 2013 to December 2016.
- [data/build-syria.py](data/build-syria.py) rebuilds all four CSV files from the saved pages.

## Problems found in sources

1. **The IMF's monthly index for Syria is wrong from October 2012 to September 2013,** and its two sides are on different bases. The World Bank's
   annual index and FAOSTAT's general index carry the same error.
2. **FAOSTAT's food index doesn't have it.** It goes from 49.2 in May 2013 to 80.9 in August, while its general index goes from 61.3 to 68.5.
3. AFP's report of May 2014 gives 387.94 as the index "at the end of 2013". _Emarat Al Youm_ gives it for the year 2013, which is right: it is the mean of the twelve months. December is 482.47.

## Unverified leads

- The EIU is quoted in a search result with 87.7% for 2013. Its report wasn't opened.
- LSE, Turkmani and Mehchy (2020), _New Consumer Price Index estimates for Syria_: the full paper may give a yearly path to test the official one.

## Gaps

- **Prices in areas outside government control.** Only the bureau's collectors, or a study of them, could say how those figures were made.
- **The IMF's months from April to September 2013.** Their origin is unknown. It doesn't affect the proposal.
- **2017–2019 by month from the bureau.** Checked only through the IMF's identical annual means; the archive has some of the bulletins.

## Searched without result

- **Internet Archive:** it refused connections after a burst of requests from me, and was offline for a time on 2026-12-17. All the bulletins needed
  for 2012 and 2013 were fetched in the end. `cbssyr.sy` itself is now a parked page (R-009).
- **IMF Working Paper 16/123**, _Syria's Conflict Economy_: 403, left alone. Enab Baladi's article of 2016 on the bureau's index: 403.
- **The central bank and UN ESCWA:** not searched further, once the bureau's own monthly tables were in hand.
