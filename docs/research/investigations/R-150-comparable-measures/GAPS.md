# Filling the remaining price gaps

Research handoff, 2026-12-22. This revises [the earlier selection](EXTENSIONS.md).
Use the [combined file](data/timeline.csv) and the [coverage table](DECISIONS.md#time-coverage).
The first and last years control selection. Display the full source period, even when only
part of it is used. Stop charts at market or basis changes. Do not treat repeated period
values as annual observations. Earlier market files remain available for strictly local use.

## Rice

The revised selection covers all 1,065 year labels from 961 through 2025 with 486 periods.
**Derived** 89 previously uncovered medieval years plus 13 modern years. The eight Kyoto
blocks also replace 21 isolated English prices, avoiding repeated switches to England.
This makes the row count unchanged. Keep the English prices available by explicit selection.

[Kyoto study, p. 9, Table 2](https://ahes.ier.hit-u.ac.jp/ahec_beijing/papers/may20_no19.pdf#page=9),
page image checked. Use the final “Composite Kyoto price series” column, copper coins per
shō. [Full transcription](data/kyoto.csv) preserves all 18 periods. For 1261–1360 use
the overlapping published periods from 1260–1279 through 1360–1379. For 1411–1420 use
1400–1419 and 1420–1439. The note says “one sho is about 0.97375 kg”. Thus **derived**
12.4 mon in the first selected period buys 0.97375 kg. Do not use the later Osaka koku ratio.
The study combines markets and estimates, tier E. Check permission for republication.

**Implementation limit.** `native-mon` is a research marker only. The [catalogue source](../../../../scripts/data/sources/ancient.ts#L2387)
starts X-JPC in 1336 and lacks a conversion rate. Allow a quantity quoted directly in the
original mon. Reject a request requiring an exchange leg into or out of mon. Never substitute
Chinese cash or infer a silver exchange rate. The original decade labels remain in
[the Chinese extract](data/china-decades.csv). A year picker can identify the applicable
period even when an exchange step is unavailable.

### Japan in 1940–1959

[Thirteen additions](data/japan-gap.csv), yen per ten kilograms. Divide by ten, **derived**.
Keep each source's date precision and controlled-price terms. No interpolation through rationing.

- [Currency chronology, prewar table](https://coin-walk.site/J064.htm), “白米 10Kg” column,
  Shōwa 15–18. 1940–1942 “3.321”, 1943 “3.363”. Use the ten-kilogram column, excluding the
  adjacent shō and carpenter columns. 1944 agrees with the independently checked
  [Shōwakan price](EXTENSIONS.md#what-the-rice-series-represents). This gives a useful
  cross-check on units only. Hold the four E candidates for direct statistical corroboration.
- [Finance Ministry history, Table 4-10 p. 448](https://www.mof.go.jp/pri/publication/policy_history/series/syusenkouwa/10_02.pdf#page=127),
  image checked, “消費者価格 (10kg)” 357.00 in 1948. [Cabinet decision 1949-04-13](https://ndlsearch.ndl.go.jp/rnavi/db/cabinet/s23_24/bib00957),
  精米 row, “405円” replacing “357円” from 1949-04-14. The new schedule is the reference
  for April 1949. These are administered prices, D.
- [Cabinet policy 1951-07-18](https://ndlsearch.ndl.go.jp/rnavi/db/cabinet/s25_26/bib01092),
  §2 and consumer reference figures, “内地精米 10キロ当 620円”, revision scheduled for
  August. Use as a policy figure, D. [Postwar retail history](https://shouwashi.com/transition-rice.html),
  Tokyo medium white rice, 10 kg, Shōwa 27 and 29, “620円” and “765円” for 1952 and
  1954. These two annual levels are secondary E candidates pending confirmation. Annual
  compilations and dated schedules can differ. Retain the dated 1955 Tokyo quote of 845
  from the earlier study, with its basis unresolved.
- [Finance Ministry FY1957 history, p. 162](https://www.mof.go.jp/pri/publication/policy_history/series/s27-48/14_02.pdf#page=70),
  image checked, fiscal 1956–57 schedule, “基本配給” 765 yen per 10 kg. The optional
  allocation has other prices. Apply the basic schedule to 1956 with the fiscal qualification.
  [Cabinet decision 1957-09-14](https://ndlsearch.ndl.go.jp/rnavi/db/cabinet/s30_33/bib01287),
  §4 and annex 1, “主要消費県” 870 from October. The 810 rate is for designated producing
  prefectures. Use the large consuming region rate instead of applying 810 to Tokyo.
  The retail history above gives 870 for 1958 and 1959, matching the 1960 Tokyo check.
  D. Retain the regional restriction. Review reuse terms of the compilations before release.

## Carpenter pay

[PWR archive](https://pwr-portugal.iseg.ulisboa.pt/?page_id=99), skilled workers files for
[Porto](https://pwr-portugal.iseg.ulisboa.pt/wp-content/uploads/2026/04/P_Skilled-and-unskilled-workers.xlsx),
[Évora](https://pwr-portugal.iseg.ulisboa.pt/wp-content/uploads/2026/04/E_Skilled-and-unskilled-workers-3.xls)
and [Coimbra](https://pwr-portugal.iseg.ulisboa.pt/wp-content/uploads/2026/04/C_skilled-workers-and-unskilled-workers.xlsx).
First sheet, A year and B “Carpenters” in “rs/day”. [Cell rows and original values](data/portugal-check.csv).
Ignore whitespace. Keep 181 observed Lisbon prices in 1703–1910. Fill missing years in
order of coverage, Porto 23, Évora three (1703, 1704, 1715). Coimbra adds no further
year. D. PWR reuse review remains open. **Derived** the median Porto/Lisbon ratio in
28 shared years through 1770 is about 0.53. A move between cities can dominate a wage
change. In local mode use [Lisbon alone](data/lisbon.csv) and withhold missing prices.
Only 1763 still uses the geometric estimate of 300 réis from equal 1762 and 1764 prices.

[US additions](data/carpenter-gap.csv), both page images checked. [Monthly Labor Review,
November 1931, p. 187, Table 4](https://fraser.stlouisfed.org/files/docs/publications/bls_mlr/bls_mlr_193111.pdf#page=195)
reports “Carpenters”, 66 quotations, May 1931 “1.400” dollars per hour, weighted by union
membership. This US sample remains an alternative. The later Chicago check below supersedes it.
[Architectural Record, January 1935, PDF p. 94](https://www.usmodernist.org/AR/AR-1935-01.pdf#page=94),
“Wage Scales in the Building Trades”, Chicago, carpenter column, 1934-11-15 “1.31¼”
= $1.3125 per hour. Use the hourly figure only. **Derived** eight-hour equivalents are $11.20
and $10.50. D, reported scales. Credit US BLS and verify private compilation reuse.

## Electricity

[New York tariffs](data/ny-power.csv). *Forty Years of Edison Service, 1882–1922*,
a US public-domain company history. These are nominal light-service prices. Use the
small-customer base or initial block at year end. Household costs beyond that block
can differ. Keep the four early national averages for a separate comparison.

- [P. 116](https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2019/08/forty_years_edison.pdf#page=130)
  gives “1.2 cents per 16 candle power lamp per hour” for 1882. Apply the
  [1883 lighting study's equivalent](EXTENSIONS.md#us-electricity) to that same stated rate,
  an inferred 24 cents per kWh in both years, tier E. Interpolate only 1884–1889 with
  **derived** 24 × (20/24)^((year − 1883)/7) cents. This is an explicit approximation.
- [Pp. 137–139](https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2019/08/forty_years_edison.pdf#page=153)
  describe “20 cents a kilowatt hour” in 1890. Retain the base price below the monthly
  discount threshold of $100. The 1900 schedule retains 20 for the first hour of average
  use and offers lower rates thereafter.
- [Pp. 140–141](https://commons.princeton.edu/josephhenry/wp-content/uploads/sites/71/2019/08/forty_years_edison.pdf#page=154)
  give the maximum after September 1902 as 15 cents, July 1905 as 10, and the July 1911
  initial block as “first 250 kilowatt hours” at 10. The 1915 maximum is 8, with a
  mid-1917 reduction to 7. Skip the intermediate January 1917 tariff under the year-end
  rule. Carry 7 through 1919. D for these schedules. Switch to annual national S116 in
  1920. That change is geographic and statistical. Suppress growth across it.
  The earlier national sample for 1902, 1907, 1912 and 1917 remains in
  [S116](data/electricity-s116.csv). [Early power](data/early-power.csv) is the earlier
  comparison model only.

## Verification and implementation

Before the Southwark addition the revised table had **1,737 periods**. The decline from 1,759 reflects combining years
within published tariffs. It covers more years. The [script](data/timeline.py) independently
checks the year sets, original period labels, tiered endpoints, reversals and missing cases.
Use the [existing comparison rule](CONSOLIDATION.md#what-changes-in-a-conversion) with the
period, market, calendar and quote basis displayed at both ends. Never enter the mon marker
as a catalogue or FX code. Mark E secondary candidates provisional and exclude them from a
production build pending review. No price can authorise a ration purchase.

Run the earlier [source checks](EXTENSIONS.md#integration-and-checks) with the additional
[inputs](data/gap-inputs.sha256) under the same cache folder. The two Finance Ministry
PDFs use their URL filenames. The other PDF names correspond to Kyoto, Architectural Record,
Monthly Labor Review and the utility history. The Japanese HTML extracts and page
transcriptions are research fixtures.

```sh
d=docs/research/investigations/R-150-comparable-measures/data
sha256sum -c "$d/gap-inputs.sha256"
python3 -I "$d/extend.py"
python3 -I "$d/timeline.py" --write
python3 -I "$d/review.py"
```

## Southwark, 1208–1209

2026-12-23. The [Winchester pipe roll for 1208–1209, p. 60](https://upload.wikimedia.org/wikipedia/commons/8/83/The_pipe_roll_of_the_bishopric_of_Winchester_for_the_fourth_year_of_the_pontificate_of_Peter_des_Roches%2C_1208-1209_%28IA_piperollofbishop00churrich%29.pdf#page=122)
records “In j carpentario per ij dies, vjd.” twice in SUWERKE expenses,
lines 34 and 39. The editor on p. xxiv states “Carpenters in Southwark
earned 3d. a day”. Page image checked against the searchable text.
**Derived** 6d / 2 days = 3d per day = 3/240 GBP in the existing English
accounting convention. Retain this local rate as one period. No assumed
hours, national average, additional board or consecutive annual observations.
Tier C for the direct payment. Historical edition, public-domain text,
no scan redistribution.

The Twiforda entry on p. 53 lines 35–37 also supports the order of magnitude.
The web transcription appears to give two shillings. Enlarging the page
shows “per vj dies, iijs” for two carpenters. **Derived** 3 × 12 / (2 × 6)
= 3d per worker-day assuming each worked all six days. Keep this as a
cross-check within one source. Exclude work priced by the job.

The selection now has **1,738 periods** including 369 for skilled labour.
Keep 1210–1262 blank. No change to the continuous run from 1263.

## Bread from 1259 and the alternative builders' series

2026-12-23. [Building Wages, Table 4, printed p. 54](https://faculty.econ.ucdavis.edu/faculty/gclark/papers/wage%20-%20jpe%20-2004.pdf#page=54)
uses “Craftsmen Day Wage (d.)”. The [decade extract](data/building.csv)
starts in 1200–1209. Image checked. Leave 1230–1239 empty. The two
relevant cells are 1250–1259 “3.74” and 1260–1269 “3.63”. These are
English building trades, broader than the skilled carpenter reference.
Offer the additional decades as a separate building wage comparison only.
Do not fill gaps in carpenter pay with them. Rights unverified.

[London workbook](EXTENSIONS.md#london-bread) Prices rows 11–15 includes wheat
(BR) and silver per penny (BP). CO is empty and Wages P9:P13 lacks
the London building craftsman rate. [Reproduction](data/bread-backcast.py)
uses the existing CO16 formula with an English decade proxy for that input.
**Derived** GBP per kg = (0.063495 + 0.031045 × decade wage in pence × BP
+ 1.22592 × BR) / BP / 240. The wage coefficient adds the two terms in
CO16. Assumption for review, use the same model for the preceding five
years with the national wage proxy. No substitution for any nonempty CO.

[Comparison](data/bread-backcast.csv) gives 16 overlap years, 1264–1279.
**Derived** gap = 100 × (proxy estimate / published prediction − 1).
Mean absolute gap 4.63%, maximum 6.66%. This measures sensitivity to the
substitution. Both models share wheat and silver inputs, so this is no
test against actual retail prices. For 1259–1263 use tier E and identify
both assumptions. Exclude when estimates are disabled. Hold years before
1259. [The Assize of Bread](https://www.jefftk.com/ross1956.pdf#page=2)
discusses a proclamation attributed to 1202. It supplies no matched
observed London retail price and loaf weight here.

The selected table now holds 1,743 periods, including 767 bread years.
Five are new estimates and 281 use the original predictions. Check both
scripts with Python isolated mode, passing no write option.

## Chicago in 1931

2026-12-23. [Monthly Labor Review, September 1933, p. 662](https://fraser.stlouisfed.org/files/docs/publications/bls_mlr/bls_mlr_193309.pdf#page=170),
“Carpenters”, Chicago, “Rates per hour (cents)” gives 1931 “162.5”.
The weekly scale column gives 44 hours. [Page 660](https://fraser.stlouisfed.org/files/docs/publications/bls_mlr/bls_mlr_193309.pdf#page=168)
explains the selected-city comparison and exceptions to survey timing.
Image checked. Preserve year precision for the retrospective row. Public
domain BLS statistics, credit the Bureau of Labor Statistics.

[All five overlap years](data/chicago-crosscheck.csv) match the previously
transcribed BLS bulletins. Same source family. **Derived** 8 × 162.5 / 100
= USD 13 per standardised eight hours. The US sample was USD 11.20, so
the revised level is 100 × (13 / 11.20 − 1) = 16.07% higher. Tier D
for the day scenario. No claim of observed day length or take-home pay.
Preserve the national comparison separately. Chicago now covers all 60
years from 1911 through 1970. The September 1934 and 1935 issues did not
yield a matching 1934 carpenter row in text search. Keep the November
1934 Chicago trade scale.

## Lisbon continuity test, 2026-12-23

[PWR Lisbon, Daily wages Lisbon](https://pwr-portugal.iseg.ulisboa.pt/?page_id=99),
row 268. A is 1763. B and M are empty. C and G both give 300 but their
row 4 headings are “Masons Lisbon” and “Stone Masons Lisbon”. The 300
carpenter estimate therefore still depends on the adjacent years. Searching
for 1763 carpinteiros and jornal in Lisbon accounts found no dated substitute.
The other trades cannot promote this estimate to an observation.

[Alternative Lisbon estimates](data/lisbon-scenarios.csv) keep a single
location. The [test](data/lisbon-check.py) reads the original extracted city
tables and withholds each overlapping Lisbon figure in 1703–1770 in turn.
**Derived** score = mean of 100 × absolute value of (estimate / observed − 1).
For each held-out date compare the unadjusted second city, that city times
the median Lisbon/city ratio from other overlap years, and geometric
interpolation between the nearest earlier and later known Lisbon wages.

| Overlap | Dates | Other city | Adjusted city | Lisbon interpolation |
| --- | ---: | ---: | ---: | ---: |
| Porto | 28 | 37.72% | 21.16% | 11.82% |
| Évora | 16 | 20.25% | 21.45% | 11.58% |

For a gap from observed years a to b, **derived** estimate at y =
wage(a) × (wage(b) / wage(a))^((y − a) / (b − a)). Holding out
six consecutive observations together gives 10.12% across 36 predictions
from overlapping windows. The comparison set changes with gap length.
These are retrospective tests with both endpoints available. The figures
are neither independent trials nor uncertainty bounds for missing years.

Use the 27 estimates only for a requested continuous Lisbon reconstruction,
tier E. Six decimals preserve arithmetic, not historical precision. For the
broader Portuguese reference retain observed locations in the other 26
slots and label city changes. In strict local mode leave all 27 empty.
An observed Porto wage answers a different question from estimated Lisbon pay.

## Southern Korea, seasonal rice

[Seasonal observations](data/korea-seasons.csv) and [reproduction](data/korea.py)
supplement the [annual summary](data/korea-rice.csv). [GPIH workbook](https://gpih.ucdavis.edu/files/Korea_prices_wages_1696-1910.xls),
Rice 1713-1900, A5 “Harvest year (from f to s)”, N2 “Silver Grams/kg”,
N3 “Average of rice prices in southern Korea”, N5 “medium grade”.
Column N contains 343 numeric prices in rows 9–384. Preserve the workbook
row, label and season letter. The final column in the extract identifies
nonblank C and E–L cells, leaving out the low grade in D. Values use
12 significant digits to suppress binary spreadsheet noise. Tier D.
Check reuse rights before publication.

**Derived** 161 labels have both rows priced and 21 have one. The
separate polished-rice summary lacks three lunar years. Two have an
f observation in the harvest sheet. N42 gives 0.645975 in 1729 and
N58 gives 1.04755 in 1737. Both use Kosong market information with
I4 “paddy” and J4 “polished rice”. N219 and N220 for 1818 are empty.
The further literature search returned 1818 as a chart tick without a
verified numerical price.

For a broader local comparison select the 195 published summary entries
first and these two single seasons only on explicit request. **Derived**
197 of 198 year labels, with changes of grade mix and period shown.
Do not infer a Gregorian month, an annual price, or a missing harvest from
the following spring. The multi-country rice reference uses Korea only
in 1868–1870 and is unchanged.
