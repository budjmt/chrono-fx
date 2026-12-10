# R-021 · Falkland Islands and Saint Helena price-index verification

Checked 2026-12-09 at revision `844ba8c`, history `history-eadc6b0213b9`.
[Filed Deep Research report](sources/deep-research-2026-12-09.md).
The earlier [Gibraltar and East Germany verification](REPORT.md) has its own
sources and disposition.

## Falklands: two workbook columns and a transition

The official Q2 2026 workbook downloaded as an Excel binary file and was
read with `xlrd`. Its `hist` sheet carries the actual period labels in
column C, the linked January 1971 index in G, the June 1999 base in J, and
the September 2012 base in N. H and O contain annual change fields, P
contains current-quarter change. Check February 2014 Standing Finance
Committee PDF pp. 8–9 from the images for the legacy definitions. It notes
that the old index was used for official purposes through 2013-09-30. The
latest website describes a basket meant to represent Stanley consumption.
[Falkland Islands RPI page and download](https://www.gov.fk/policy/statistics/retail-price-index/)
[2014 Committee table, PDF pp. 8–9](https://www.assembly.gov.fk/jdownloads/Committees/Standing%20Finance%20Committee/SFC%202014/SFC%20Agenda%2026%20February%202014.pdf#page=8)

The early worksheet rows can be misleading. For example, calendar and
calculated continuous fields are populated in `A9:B12` and `G9:G12`, with
no corresponding dated observation in column C. The 2014 print table
confirms the pre-1989 December observations, starting after the January 1971
reference. No 1971–89 year qualifies for four-quarter annualisation.
Rows 82–230 contain 149 genuinely labelled quarter rows from Q2 1989 to
Q2 2026. The October 2026 Gazette (No. 21, p. 4 notice 104), image checked,
adds **131.780 for Q3 2026**. That quarter is fresher than the workbook
and still leaves 2026 incomplete. The July Gazette (No. 17, p. 3) confirms
the corrected 2026 Q1 value 126.379 and Q2 value 130.652.
[October Gazette, p. 4](https://www.gov.fk/legalservices/wp-content/uploads/sites/31/2026/10/Falkland-Islands-Gazette-No-21-dated-31-October-2026.pdf#page=4)
[July Gazette, p. 3](https://www.gov.fk/legalservices/wp-content/uploads/sites/31/2026/10/Falkland-Islands-Gazette-No-17-dated-31-July-2026.pdf#page=3)

The 1999 rebase is reproducible at `G122/J122` (8.8955441) and the
March 2000 overlap `G125/J125`. At the later transition G/N is
14.436579 in 2012 Q3 and 14.675733 in 2013 Q3. A single multiplier at
the base quarter would disregard the different baskets over the parallel run.
From late 2025, G itself diverges from N and from the Gazette:
`G228 / G227 − 1` equals +2.08094% in 2025 Q4, while `N228 / N227 − 1`
equals +0.21898%. The Gazette confirms the latter rounded to +0.2%
and shows +2.1% as **annual** growth. The G movement numerically matches
the annual change. The workbook issue repeats for 2026 Q2. This is a
checkable inconsistency, with the precise spreadsheet cause still open.
Use N for 2014 onward and G for 1990–2012 as separate series pending source
clarification. Hold 2013 as the transition year.
[February Gazette, notice 22 p. 2](https://www.gov.fk/legalservices/wp-content/uploads/sites/31/2026/04/Falkland-Islands-Gazette-No-6-dated-28-February-2026.pdf#page=2)

## Saint Helena: current linked presentation and the 2024 scope change

The official download redirect returned `Inflation-12.xlsx`, dated
2026-10-20. `Quarterly!F1:EC1` gives the period labels and
`Quarterly!F11:EC11` is `CPI.ALL`, with 128 positive end-of-quarter
levels from 1994 Q4 to 2026 Q3. `About!A9` states that pre-Q3 2024
observations have not been adjusted for changes in basket composition.
It identifies removal of expenditures such as mortgage principal and
adoption of the COICOP classification. `About!A11` identifies housing,
household energy and all-items revisions for Q3 2025 through Q2 2026.
1995–2023 has 29 complete RPI years on the published numeric scale.
2025 is a separate complete CPI year. 2024 contains the change in
concept and 2026 lacks Q4. The 2009 survey and Q2 2010 base of the
earlier official RPI are corroborated by the January 2018 bulletin
(printed p. 4, image inspected).
[Saint Helena workbook](https://www.sainthelena.gov.sh/documents/Inflation-12.xlsx)
[October 2026 bulletin](https://www.sainthelena.gov.sh/statistical-update-price-inflation-q326/)
[January 2018 bulletin, p. 4](https://www.sainthelena.gov.sh/documents/Stats-Bulletin-1-2018.pdf#page=4)

`DX11` supplies missing 2025 Q2, 103.587956, and the four quarters give
104.365186. The official interactive chart CSV also downloaded. It corroborates
rounded published levels from 2018 onwards, using the first `All items (100.0)`
column for levels and the second for growth. In `Annual!AK2` the stored
number is 0.05006205 with Excel percent formatting, unlike earlier cells
using numeric percentages. It represents **5.0062%**, the mean of four
year-on-year rates. The ratio of two annual index means is a separate
calculation. Source the annual price levels from `Quarterly!11:11`.
[Saint Helena chart data](https://datawrapper.dwcdn.net/iyYbU/43/dataset.csv)

## Quantitative impact and replay

The shipped catalog has `FKP` with economy `FK` and `SHP` with economy
`SH`. Both have nominal FX coverage. Neither economy has local CPI in
the annual or monthly history. The research calculation takes the mean
of four comparable published quarter levels, then multiplies the starting
amount by the destination-year mean divided by the starting-year mean.
The [audit ledger](data/islands-price-review.csv) gives source coordinates,
coverage and representative calculations without reproducing full series.

| In-memory app replay, 100 local pounds | Shipped result    |  Candidate result |
| -------------------------------------- | ----------------- | ----------------: |
| FKP, 2004 → 2012                       | `no-price-index`  | 144.11248 FKP (B) |
| FKP, 2024 → 2025                       | `no-price-index`  | 101.42596 FKP (B) |
| SHP, 2004 → 2012                       | `no-price-index`  | 153.71858 SHP (B) |
| SHP, 2020 → 2021                       | `no-price-index`  | 101.32196 SHP (B) |
| GBP, 2004 → 2012 benchmark             | 125.62083 GBP (A) | 125.62083 GBP (A) |
| FKP/SHP → GBP, 2012 nominal            | 100 GBP (B), each | 100 GBP (B), each |

The Falklands 2004→2012 result reproduces the incoming comparison. The
current Saint Helena workbook gives 153.71858 rather than the older rounded
yearbook calculation 153.74313 (−0.02455 SHP, or −0.0160%). It gives
101.32196 for 2020→2021 (−0.02016 SHP from the incoming 101.34212).
Using the suspect Falklands G column would have returned 102.76124 rather
than 101.42596 FKP for 2024→2025 (+1.33528 FKP). With omitted transition
years and breaks on the first following points, the replay rejects
FKP 2012→2014 and SHP 2023→2025 and 2024→2025. In total there are **67
numerically complete calendar years**, with **65** possible in a conservative
split (35 FK and 30 SH). The lone post-transition Saint Helena year gives
no cross-year comparison by itself. No rights-cleared observations are
proposed for immediate publication. Gains versus zero local observations
are coverage and local accuracy, with no defined percentage gain.

## Access and reuse

The two current workbooks were recovered, parsed and kept in the ignored
research cache. SHA-256 values are
`d3ebdd19d6ae1d53564d72028e7cf81a76702f794bb39d8a9d30f98c7bfffab9`
for Falklands and
`25b5a47dbbcc36474e7c12245e5ef1064ea841b6d960ab946b3b8476b4d7fad7`
for Saint Helena. The Falklands archive-vintage links returned HTML and
the incoming government yearbook URLs for both islands returned 404.
The older documents remain comparison leads. Falklands website terms
§3 say “Any other use requires written permission.” I did not find an
applicable Saint Helena data licence. The generic terms URL redirected
to unrelated prize-draw terms. No publisher was contacted and the
full numerical series remains check-only. [Falklands terms §3](https://www.gov.fk/terms-and-conditions/)
[Saint Helena Statistics resources](https://www.sainthelena.gov.sh/st-helena/statistics/resources/)
